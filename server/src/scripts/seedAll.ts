import { execSync } from 'child_process'

const run = (command: string) => {
  console.log(`\n🚀 Running: ${command}`)
  execSync(command, { stdio: 'inherit' })
}

try {
  run('tsx src/scripts/seedUsers.ts')
  run('tsx src/scripts/seedEntries.ts')
  run('tsx src/scripts/seedAppointments.ts')
  run('tsx src/scripts/seedSummaries.ts')

  console.log('\n✅ All data seeded successfully!')
  process.exit(0)
} catch (error) {
  console.error('\n❌ Seeding failed:', error)
  process.exit(1)
}