export interface UserContactDto
{
    contactAppUserId: string | null;
    email: string;
    firstName: string | null;
    lastName: string | null;
    lastSharedAt: string;
    shareCount: number;
    avatarUrl?: string | null;
}
