/**
 * BE SEEN.PH - Claim Actions (Server Actions)
 * Handles business claim workflow
 */

'use server';

import { revalidatePath } from 'next/cache';
import { createClient, createAdminClient } from '@/lib/supabase-server';
import type { ClaimRequest, BusinessProfile } from '@/lib/database.types';

interface ClaimResult {
  success: boolean;
  data?: ClaimRequest;
  error?: string;
}

interface BusinessResult {
  success: boolean;
  data?: BusinessProfile;
  error?: string;
}

// ============================================================================
// CLAIM ACTIONS
// ============================================================================

/**
 * Submit a new claim request for a business
 */
export async function submitClaimRequest(
  businessId: string,
  verificationEmail: string,
  verificationPhone?: string
): Promise<ClaimResult> {
  try {
    const supabase = await createClient();
    
    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    // Check if business exists and is unclaimed
    const { data: business, error: businessError } = await supabase
      .from('business_profiles')
      .select('verification_status, claimed_by')
      .eq('id', businessId)
      .single();

    if (businessError || !business) {
      return { success: false, error: 'Business not found' };
    }

    if (business.verification_status !== 'unclaimed') {
      return { success: false, error: 'Business is already claimed or pending' };
    }

    // Check for existing pending claim
    const { data: existingClaim } = await supabase
      .from('claim_requests')
      .select('id')
      .eq('business_id', businessId)
      .eq('claimed_by', user.id)
      .eq('status', 'pending')
      .single();

    if (existingClaim) {
      return { success: false, error: 'You already have a pending claim for this business' };
    }

    // Create claim request
    const { data: claim, error: claimError } = await supabase
      .from('claim_requests')
      .insert({
        business_id: businessId,
        claimed_by: user.id,
        verification_email: verificationEmail,
        verification_phone: verificationPhone || null,
        status: 'pending',
      })
      .select()
      .single();

    if (claimError) {
      console.error('Claim creation error:', claimError);
      return { success: false, error: 'Failed to submit claim request' };
    }

    // Update business verification status
    await supabase
      .from('business_profiles')
      .update({ verification_status: 'pending' })
      .eq('id', businessId);

    revalidatePath(`/directory/${businessId}`);
    return { success: true, data: claim as ClaimRequest };
  } catch (error) {
    console.error('Submit claim error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}

/**
 * Get claim requests for a user
 */
export async function getUserClaimRequests(): Promise<{ success: boolean; data?: ClaimRequest[]; error?: string }> {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { data: claims, error } = await supabase
      .from('claim_requests')
      .select('*')
      .eq('claimed_by', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Get claims error:', error);
      return { success: false, error: 'Failed to fetch claims' };
    }

    return { success: true, data: claims as ClaimRequest[] };
  } catch (error) {
    console.error('Get claims error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}

/**
 * Get claim request by ID
 */
export async function getClaimRequestById(claimId: string): Promise<{ success: boolean; data?: ClaimRequest; error?: string }> {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { data: claim, error } = await supabase
      .from('claim_requests')
      .select('*')
      .eq('id', claimId)
      .eq('claimed_by', user.id)
      .single();

    if (error || !claim) {
      return { success: false, error: 'Claim not found' };
    }

    return { success: true, data: claim as ClaimRequest };
  } catch (error) {
    console.error('Get claim error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}

// ============================================================================
// ADMIN ACTIONS
// ============================================================================

/**
 * Approve a claim request (Admin only)
 */
export async function approveClaim(claimId: string): Promise<ClaimResult> {
  try {
    const supabase = await createClient();
    
    // Verify admin
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      return { success: false, error: 'Unauthorized' };
    }

    // Get claim details
    const { data: claim, error: claimError } = await supabase
      .from('claim_requests')
      .select('*')
      .eq('id', claimId)
      .eq('status', 'pending')
      .single();

    if (claimError || !claim) {
      return { success: false, error: 'Claim not found or already processed' };
    }

    // Use admin client for updates
    const adminClient = createAdminClient();

    // Update claim status
    const { data: updatedClaim, error: updateError } = await adminClient
      .from('claim_requests')
      .update({
        status: 'approved',
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString(),
        tokens_awarded: true,
        tokens_awarded_at: new Date().toISOString(),
      })
      .eq('id', claimId)
      .select()
      .single();

    if (updateError) {
      console.error('Approve claim error:', updateError);
      return { success: false, error: 'Failed to approve claim' };
    }

    // Update business profile
    await adminClient
      .from('business_profiles')
      .update({
        claimed_by: claim.claimed_by,
        claimed_at: new Date().toISOString(),
        verification_status: 'verified',
        status: 'active',
      })
      .eq('id', claim.business_id);

    // Award 3 gold tokens
    await adminClient
      .from('token_transactions')
      .insert({
        business_id: claim.business_id,
        amount: 3,
        transaction_type: 'claim_reward',
        description: 'Welcome bonus for claiming your business',
        balance_after: 3,
        related_id: claimId,
      });

    revalidatePath('/admin/claims');
    revalidatePath(`/directory/${claim.business_id}`);
    
    return { success: true, data: updatedClaim as ClaimRequest };
  } catch (error) {
    console.error('Approve claim error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}

/**
 * Reject a claim request (Admin only)
 */
export async function rejectClaim(claimId: string, reason: string): Promise<ClaimResult> {
  try {
    const supabase = await createClient();
    
    // Verify admin
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      return { success: false, error: 'Unauthorized' };
    }

    const adminClient = createAdminClient();

    // Get claim details first
    const { data: claim } = await adminClient
      .from('claim_requests')
      .select('business_id')
      .eq('id', claimId)
      .single();

    // Update claim status
    const { data: updatedClaim, error: updateError } = await adminClient
      .from('claim_requests')
      .update({
        status: 'rejected',
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString(),
        rejection_reason: reason,
      })
      .eq('id', claimId)
      .select()
      .single();

    if (updateError) {
      console.error('Reject claim error:', updateError);
      return { success: false, error: 'Failed to reject claim' };
    }

    // Reset business status back to unclaimed
    if (claim?.business_id) {
      await adminClient
        .from('business_profiles')
        .update({ verification_status: 'unclaimed' })
        .eq('id', claim.business_id);
    }

    revalidatePath('/admin/claims');
    return { success: true, data: updatedClaim as ClaimRequest };
  } catch (error) {
    console.error('Reject claim error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}

// ============================================================================
// BUSINESS PROFILE ACTIONS
// ============================================================================

/**
 * Update claimed business profile
 */
export async function updateBusinessProfile(
  businessId: string,
  updates: Partial<BusinessProfile>
): Promise<BusinessResult> {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    // Verify ownership
    const { data: business, error: businessError } = await supabase
      .from('business_profiles')
      .select('claimed_by')
      .eq('id', businessId)
      .single();

    if (businessError || !business) {
      return { success: false, error: 'Business not found' };
    }

    if (business.claimed_by !== user.id) {
      return { success: false, error: 'Not authorized to update this business' };
    }

    const { data: updatedBusiness, error } = await supabase
      .from('business_profiles')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', businessId)
      .select()
      .single();

    if (error) {
      console.error('Update business error:', error);
      return { success: false, error: 'Failed to update business profile' };
    }

    revalidatePath(`/dashboard/business`);
    revalidatePath(`/directory/${businessId}`);
    
    return { success: true, data: updatedBusiness as BusinessProfile };
  } catch (error) {
    console.error('Update business error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}

/**
 * Get business profile for current user
 */
export async function getMyBusiness(): Promise<BusinessResult> {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { data: business, error } = await supabase
      .from('business_profiles')
      .select('*')
      .eq('claimed_by', user.id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return { success: false, error: 'No business found. Please claim a business first.' };
      }
      console.error('Get business error:', error);
      return { success: false, error: 'Failed to fetch business profile' };
    }

    return { success: true, data: business as BusinessProfile };
  } catch (error) {
    console.error('Get business error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}
