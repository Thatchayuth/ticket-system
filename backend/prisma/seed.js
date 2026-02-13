const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create Categories one by one
  const categoryData = [
    { name: 'IT', color: '#3B82F6', icon: 'bi-pc-display' },
    { name: 'เครื่องจักร', color: '#F59E0B', icon: 'bi-gear' },
    { name: 'อาคาร', color: '#10B981', icon: 'bi-building' },
    { name: 'ไฟฟ้า', color: '#EF4444', icon: 'bi-lightning' },
    { name: 'ประปา', color: '#06B6D4', icon: 'bi-droplet' },
  ];

  let catCount = 0;
  for (const cat of categoryData) {
    const existing = await prisma.category.findFirst({ where: { name: cat.name } });
    if (!existing) {
      await prisma.category.create({ data: cat });
      catCount++;
    }
  }
  console.log('✅ Categories created:', catCount);

  // Create Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const existingAdmin = await prisma.user.findUnique({ where: { email: 'admin@example.com' } });
  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        displayName: 'System Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
      },
    });
    console.log('✅ Admin user created: admin@example.com');
  } else {
    console.log('⏭️ Admin already exists');
  }

  // Create Technicians
  const techPassword = await bcrypt.hash('tech123', 10);
  const technicians = [
    { displayName: 'ช่าง IT 1', email: 'tech.it1@example.com', password: techPassword, role: 'technician' },
    { displayName: 'ช่าง IT 2', email: 'tech.it2@example.com', password: techPassword, role: 'technician' },
    { displayName: 'ช่างเครื่องจักร 1', email: 'tech.machine1@example.com', password: techPassword, role: 'technician' },
    { displayName: 'ช่างอาคาร 1', email: 'tech.building1@example.com', password: techPassword, role: 'technician' },
    { displayName: 'ช่างไฟฟ้า 1', email: 'tech.electric1@example.com', password: techPassword, role: 'technician' },
  ];

  let techCount = 0;
  for (const tech of technicians) {
    const existing = await prisma.user.findUnique({ where: { email: tech.email } });
    if (!existing) {
      await prisma.user.create({ data: tech });
      techCount++;
    }
  }
  console.log('✅ Technicians created:', techCount);

  // Create sample tickets
  const allCategories = await prisma.category.findMany();
  const allTechnicians = await prisma.user.findMany({ where: { role: 'technician' } });

  const existingTickets = await prisma.ticket.count();
  if (existingTickets === 0 && allCategories.length > 0) {
    const ticketData = [
      {
        ticketNo: 'TK-20260204-001',
        lineUserId: 'U1234567890abcdef',
        userName: 'สมชาย ใจดี',
        subject: 'คอมพิวเตอร์เปิดไม่ติด',
        description: 'คอมพิวเตอร์โต๊ะทำงาน ตึก A ชั้น 3 เปิดไม่ติด กดปุ่มเพาเวอร์แล้วไม่มีอะไรเกิดขึ้น',
        status: 'new',
        priority: 'high',
        categoryId: allCategories[0]?.id,
      },
      {
        ticketNo: 'TK-20260204-002',
        lineUserId: 'U9876543210fedcba',
        userName: 'สมหญิง รักงาน',
        subject: 'เครื่องจักร Line 3 มีเสียงดัง',
        description: 'เครื่องจักรใน Line 3 มีเสียงดังผิดปกติ เหมือนมีอะไรหลวม ขอให้ช่างมาตรวจสอบ',
        status: 'in_progress',
        priority: 'urgent',
        categoryId: allCategories[1]?.id,
        assignedTo: allTechnicians[2]?.id,
      },
      {
        ticketNo: 'TK-20260204-003',
        lineUserId: 'Uabcdef1234567890',
        userName: 'วิชัย ช่างคิด',
        subject: 'ห้องน้ำชั้น 2 น้ำรั่ว',
        description: 'ห้องน้ำหญิง ชั้น 2 ตึก B มีน้ำรั่วจากท่อใต้อ่างล้างมือ',
        status: 'done',
        priority: 'medium',
        categoryId: allCategories[4]?.id,
        assignedTo: allTechnicians[3]?.id,
        closedAt: new Date(),
      },
      {
        ticketNo: 'TK-20260204-004',
        lineUserId: 'U1111222233334444',
        userName: 'มานี มานะ',
        subject: 'ไฟห้องประชุมใหญ่ไม่ติด 2 ดวง',
        description: 'ห้องประชุมใหญ่ ชั้น 5 มีไฟเสีย 2 ดวง ทำให้แสงไม่พอ',
        status: 'new',
        priority: 'low',
        categoryId: allCategories[3]?.id,
      },
      {
        ticketNo: 'TK-20260204-005',
        lineUserId: 'U5555666677778888',
        userName: 'ประสงค์ ดีใจ',
        subject: 'แอร์ห้องทำงานไม่เย็น',
        description: 'แอร์ห้องฝ่ายบัญชี ชั้น 4 เปิดแล้วลมออกแต่ไม่เย็น',
        status: 'new',
        priority: 'medium',
        categoryId: allCategories[2]?.id,
      },
    ];

    for (const ticket of ticketData) {
      await prisma.ticket.create({ data: ticket });
    }
    console.log('✅ Sample tickets created: 5');
  } else {
    console.log('⏭️ Tickets already exist or no categories');
  }

  console.log('');
  console.log('🎉 Seeding completed!');
  console.log('');
  console.log('📋 Login credentials:');
  console.log('   Admin: admin@example.com / admin123');
  console.log('   Tech:  tech.it1@example.com / tech123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
