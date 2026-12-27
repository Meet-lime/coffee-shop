
import { Hono } from 'hono'
import { coffeeRoute } from './routes/coffees.ts'

export type { Coffee, CoffeeType } from './services/CoffeeService.ts'

export const app = new Hono()
  .get('/', (c) => c.json({ message: 'Coffee Shop API is running' }))
  .route('/api/coffees', coffeeRoute)

export type AppType = typeof app
