import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Create or Update Admin User
  const admin = await prisma.user.upsert({
    where: { email: 'claudiu.baltariu@student.usv.ro' },
    update: {
      status: 'ACTIVE',
      role: 'ADMIN',
    },
    create: {
      id: 'cmpf8qbgq0000opm0etfsyez4',
      email: 'claudiu.baltariu@student.usv.ro',
      name: 'Claudiu Baltariu',
      status: 'ACTIVE',
      role: 'ADMIN',
    },
  });

  console.log('Admin user verified:', admin.email);

  // 2. Generate some mock questionnaires
  const questionnaires = await Promise.all([
    prisma.questionnaire.upsert({
      where: { slug: 'evaluare-maturitate-digitala' },
      update: {},
      create: {
        title: 'Evaluare Maturitate Digitală',
        slug: 'evaluare-maturitate-digitala',
        description: 'Află nivelul de digitalizare al afacerii tale',
        status: 'PUBLISHED',
        ownerId: admin.id,
      },
    }),
    prisma.questionnaire.upsert({
      where: { slug: 'audit-hr' },
      update: {},
      create: {
        title: 'Audit HR și Procese',
        slug: 'audit-hr',
        description: 'Evaluare pentru departamentul de resurse umane',
        status: 'PUBLISHED',
        ownerId: admin.id,
      },
    }),
  ]);

  console.log(`Created ${questionnaires.length} questionnaires`);

  // 3. Generate some mock leads
  // Clean existing mock leads to avoid duplicates
  await prisma.lead.deleteMany({
    where: { source: { in: ['homepage_lead_form', 'facebook_ads', 'google_ads', 'direct'] } }
  });

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const sources = ['homepage_lead_form', 'facebook_ads', 'google_ads', 'direct'];
  const leads: any[] = [];

  for (let i = 0; i < 40; i++) {
    const randomDays = Math.floor(Math.random() * 30);
    const date = new Date(Date.now() - randomDays * 24 * 60 * 60 * 1000);
    const source = sources[Math.floor(Math.random() * sources.length)];
    
    leads.push({
      name: `Lead Test ${i}`,
      email: `lead${i}@example.com`,
      phone: `07000000${i.toString().padStart(2, '0')}`,
      source: source,
      status: i % 5 === 0 ? 'CONTACTED' : 'NEW',
      questionnaireId: questionnaires[i % 2].id,
      createdAt: date,
    });
  }

  await prisma.lead.createMany({ data: leads });
  console.log(`Created ${leads.length} leads`);

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
