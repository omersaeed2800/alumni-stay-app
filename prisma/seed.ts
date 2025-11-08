import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create some universities
  const universities = [
    { name: "University of Massachusetts", domain: "umass.edu" },
    { name: "Boston University", domain: "bu.edu" },
    { name: "Harvard University", domain: "harvard.edu" },
    { name: "MIT", domain: "mit.edu" },
    { name: "Northeastern University", domain: "northeastern.edu" },
    { name: "University of California, Berkeley", domain: "berkeley.edu" },
    { name: "Stanford University", domain: "stanford.edu" },
    { name: "New York University", domain: "nyu.edu" },
    { name: "Columbia University", domain: "columbia.edu" },
    { name: "University of Pennsylvania", domain: "upenn.edu" },
  ];

  for (const uni of universities) {
    await prisma.university.upsert({
      where: { domain: uni.domain },
      update: {},
      create: uni,
    });
  }

  console.log("Seeded universities");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

