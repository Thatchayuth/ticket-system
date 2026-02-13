"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    await prisma.ticketApprovalLog.deleteMany();
    await prisma.ticketLog.deleteMany();
    await prisma.ticketImage.deleteMany();
    await prisma.ticket.deleteMany();
    await prisma.user.deleteMany();
    await prisma.category.deleteMany();
    await prisma.department.deleteMany();
    await prisma.workflowType.deleteMany();
    console.log('🧹 Cleared existing data');
    const woType = await prisma.workflowType.create({
        data: { code: 'WO', name: 'Work Order', description: 'คำสั่งงาน - ส่งตรงถึง Admin' },
    });
    const wrType = await prisma.workflowType.create({
        data: { code: 'WR', name: 'Work Request', description: 'คำของาน - ต้องผ่านการอนุมัติจาก Manager' },
    });
    console.log('✅ Workflow types created: WO, WR');
    const departments = await Promise.all([
        prisma.department.create({ data: { code: 'IT', name: 'แผนกไอที' } }),
        prisma.department.create({ data: { code: 'PROD', name: 'แผนกผลิต' } }),
        prisma.department.create({ data: { code: 'HR', name: 'แผนกทรัพยากรบุคคล' } }),
        prisma.department.create({ data: { code: 'ACC', name: 'แผนกบัญชี' } }),
        prisma.department.create({ data: { code: 'MNT', name: 'แผนกซ่อมบำรุง' } }),
    ]);
    console.log('✅ Departments created:', departments.length);
    const categories = await Promise.all([
        prisma.category.create({ data: { name: 'IT', color: '#3B82F6', icon: 'bi-pc-display', workflowTypeId: woType.id } }),
        prisma.category.create({ data: { name: 'เครื่องจักร', color: '#F59E0B', icon: 'bi-gear', workflowTypeId: wrType.id } }),
        prisma.category.create({ data: { name: 'อาคาร', color: '#10B981', icon: 'bi-building', workflowTypeId: woType.id } }),
        prisma.category.create({ data: { name: 'ไฟฟ้า', color: '#EF4444', icon: 'bi-lightning', workflowTypeId: woType.id } }),
        prisma.category.create({ data: { name: 'ประปา', color: '#06B6D4', icon: 'bi-droplet', workflowTypeId: woType.id } }),
        prisma.category.create({ data: { name: 'จัดซื้อ/จัดจ้าง', color: '#8B5CF6', icon: 'bi-cart-check', workflowTypeId: wrType.id } }),
    ]);
    console.log('✅ Categories created:', categories.length);
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.create({
        data: {
            displayName: 'System Admin',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'admin',
        },
    });
    console.log('✅ Admin user created:', admin.email);
    const mgrPassword = await bcrypt.hash('mgr123', 10);
    const managers = await Promise.all([
        prisma.user.create({
            data: { displayName: 'หัวหน้าแผนกผลิต', email: 'mgr.prod@example.com', password: mgrPassword, role: 'manager', departmentId: departments[1].id },
        }),
        prisma.user.create({
            data: { displayName: 'หัวหน้าแผนก IT', email: 'mgr.it@example.com', password: mgrPassword, role: 'manager', departmentId: departments[0].id },
        }),
    ]);
    console.log('✅ Managers created:', managers.length);
    const techPassword = await bcrypt.hash('tech123', 10);
    const technicians = await prisma.user.createMany({
        data: [
            { displayName: 'ช่าง IT 1', email: 'tech.it1@example.com', password: techPassword, role: 'technician', departmentId: departments[0].id },
            { displayName: 'ช่าง IT 2', email: 'tech.it2@example.com', password: techPassword, role: 'technician', departmentId: departments[0].id },
            { displayName: 'ช่างเครื่องจักร 1', email: 'tech.machine1@example.com', password: techPassword, role: 'technician', departmentId: departments[1].id },
            { displayName: 'ช่างอาคาร 1', email: 'tech.building1@example.com', password: techPassword, role: 'technician', departmentId: departments[4].id },
            { displayName: 'ช่างไฟฟ้า 1', email: 'tech.electric1@example.com', password: techPassword, role: 'technician', departmentId: departments[4].id },
        ],
    });
    console.log('✅ Technicians created:', technicians.count);
    const allTechnicians = await prisma.user.findMany({ where: { role: 'technician' } });
    await prisma.ticket.createMany({
        data: [
            {
                ticketNo: 'WO20260204-001',
                workflowCode: 'WO',
                workflowTypeId: woType.id,
                lineUserId: 'U1234567890abcdef',
                userName: 'สมชาย ใจดี',
                subject: 'คอมพิวเตอร์เปิดไม่ติด',
                description: 'คอมพิวเตอร์โต๊ะทำงาน ตึก A ชั้น 3 เปิดไม่ติด กดปุ่มเพาเวอร์แล้วไม่มีอะไรเกิดขึ้น',
                status: 'new',
                priority: 'high',
                categoryId: categories[0].id,
                departmentId: departments[0].id,
            },
            {
                ticketNo: 'WO20260204-002',
                workflowCode: 'WO',
                workflowTypeId: woType.id,
                lineUserId: 'Uabcdef1234567890',
                userName: 'วิชัย ช่างคิด',
                subject: 'ห้องน้ำชั้น 2 น้ำรั่ว',
                description: 'ห้องน้ำหญิง ชั้น 2 ตึก B มีน้ำรั่วจากท่อใต้อ่างล้างมือ',
                status: 'done',
                priority: 'medium',
                categoryId: categories[4].id,
                assignedTo: allTechnicians[3]?.id,
                closedAt: new Date(),
                departmentId: departments[4].id,
            },
            {
                ticketNo: 'WR20260204-001',
                workflowCode: 'WR',
                workflowTypeId: wrType.id,
                lineUserId: 'U9876543210fedcba',
                userName: 'สมหญิง รักงาน',
                subject: 'เครื่องจักร Line 3 มีเสียงดัง',
                description: 'เครื่องจักรใน Line 3 มีเสียงดังผิดปกติ เหมือนมีอะไรหลวม ขอให้ช่างมาตรวจสอบ',
                status: 'in_progress',
                priority: 'urgent',
                categoryId: categories[1].id,
                assignedTo: allTechnicians[2]?.id,
                approvalStatus: 'approved',
                departmentId: departments[1].id,
            },
            {
                ticketNo: 'WR20260204-002',
                workflowCode: 'WR',
                workflowTypeId: wrType.id,
                lineUserId: 'U1111222233334444',
                userName: 'มานี มานะ',
                subject: 'ขอจัดซื้ออะไหล่เครื่องจักร',
                description: 'ขอจัดซื้ออะไหล่เครื่องจักร Line 5 จำนวน 3 ชิ้น เนื่องจากชิ้นส่วนเดิมสึกหรอ',
                status: 'pending_approval',
                priority: 'medium',
                categoryId: categories[5].id,
                approvalStatus: 'pending',
                departmentId: departments[1].id,
            },
            {
                ticketNo: 'WO20260204-003',
                workflowCode: 'WO',
                workflowTypeId: woType.id,
                lineUserId: 'U5555666677778888',
                userName: 'ประสงค์ ดีใจ',
                subject: 'แอร์ห้องทำงานไม่เย็น',
                description: 'แอร์ห้องฝ่ายบัญชี ชั้น 4 เปิดแล้วลมออกแต่ไม่เย็น',
                status: 'new',
                priority: 'medium',
                categoryId: categories[2].id,
                departmentId: departments[3].id,
            },
        ],
    });
    console.log('✅ Sample tickets created');
    console.log('');
    console.log('🎉 Seeding completed!');
    console.log('');
    console.log('📋 Login credentials:');
    console.log('   Admin:   admin@example.com / admin123');
    console.log('   Manager: mgr.prod@example.com / mgr123');
    console.log('   Manager: mgr.it@example.com / mgr123');
    console.log('   Tech:    tech.it1@example.com / tech123');
}
main()
    .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map