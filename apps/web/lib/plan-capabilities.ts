import { WorkspaceProps } from "@/lib/types";

// Get the capabilities of a workspace based on the plan
export const getPlanCapabilities = (
  plan: WorkspaceProps["plan"] | undefined | string,
) => {
  return {
    canAddFolder: true,
    canManageFolderPermissions: true, // default access level is write
    canManageCustomers: true,
    canCreateWebhooks: true,
    canManageProgram: true,
    canTrackConversions: true,
    canExportAuditLogs: true,
    canUseAdvancedRewardLogic: true,
    canSetRewardSpendLimit: true,
    canMessagePartners: true,
    canSendEmailCampaigns: true,
    canDiscoverPartners: true,
    canManageFraudEvents: true,
    canUseGroupMoveRule: true,
    canUseBountySocialMetrics: true,
    canInstallAdvancedIntegrations: true,
    canRequestSlackSupportInvite: true,
    canCreateReferralReward: true,
  };
};
