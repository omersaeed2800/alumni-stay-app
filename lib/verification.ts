import { db } from "./db";

/**
 * Validate if an email domain matches a registered university
 */
export async function validateUniversityEmail(email: string): Promise<{
  valid: boolean;
  universityId?: string;
  domain?: string;
}> {
  const domain = email.split("@")[1]?.toLowerCase();
  
  if (!domain) {
    return { valid: false };
  }

  const university = await db.university.findFirst({
    where: {
      domain: domain,
      verified: true,
    },
  });

  if (university) {
    return {
      valid: true,
      universityId: university.id,
      domain: university.domain,
    };
  }

  return { valid: false };
}

/**
 * Check if user's ID is verified
 */
export async function isUserVerified(userId: string): Promise<boolean> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { idVerified: true, emailVerified: true },
  });

  return user?.idVerified === true && user?.emailVerified === true;
}

/**
 * Validate gender matching for stay requests
 */
export function validateGenderMatch(userGender: string, targetGender: string): boolean {
  return userGender === targetGender;
}

