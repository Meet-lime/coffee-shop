
import { describe, expect, it } from 'vitest'
import { CoffeeService } from '../services/CoffeeService.ts'
import type { NewCoffee } from '../services/CoffeeService.ts'

const espresso: NewCoffee = {
  name: 'Espresso',
  type: 'hot',
  price: 50,
  description: 'Rich, concentrated coffee',
  available: true,
}

describe('CoffeeService (in-memory)', () => {

  it('แสดงเมนูทั้งหมดและค้นหาตาม ID', async () => {
    const service = new CoffeeService([espresso])

    expect(await service.findAll()).toEqual([
      { ...espresso, id: 1 },
    ])

    expect(await service.findById(1)).toEqual({
      ...espresso,
      id: 1,
    })

    expect(await service.findById(999)).toBeUndefined()
  })

  it('เพิ่มเมนูกาแฟได้', async () => {
    const service = new CoffeeService([espresso])

    const coffee = await service.create({
      ...espresso,
      name: 'Americano',
    })

    expect(coffee.id).toBe(2)
    expect(coffee.name).toBe('Americano')
  })

  it('แก้ไขข้อมูลเมนูกาแฟได้', async () => {
    const service = new CoffeeService([espresso])

    const updated = await service.update(1, {
      price: 55,
      available: false,
    })

    expect(updated).toMatchObject({
      id: 1,
      price: 55,
      available: false,
    })
  })

  it('ลบเมนูกาแฟได้', async () => {
    const service = new CoffeeService([espresso])

    expect(await service.remove(1)).toBe(true)
    expect(await service.findAll()).toEqual([])
    expect(await service.remove(999)).toBe(false)
  })

})
