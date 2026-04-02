import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProfilePermissions } from "@/types/profile-types";
import type { UserData } from "@/types/types";

interface InstitutionOverviewProps {
  isOwnProfile: boolean;
  permissions: ProfilePermissions;
  user: UserData;
}

export default function InstitutionOverview({
  user,
  permissions,
  isOwnProfile,
}: InstitutionOverviewProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Institution Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div>
              <h3 className="font-medium text-lg">Institution</h3>
              <p className="text-muted-foreground text-sm">{user.name}</p>
            </div>
            <div>
              <h3 className="font-medium text-lg">Role</h3>
              <p className="text-muted-foreground text-sm">{user.role}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
