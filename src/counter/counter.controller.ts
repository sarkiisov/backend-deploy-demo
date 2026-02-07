import { Controller, Get } from "@nestjs/common";
import { CounterService } from "./counter.service";

@Controller("counter")
export class CounterController {
  constructor(private readonly counterService: CounterService) {}

  @Get()
  async getCounter() {
    const value = await this.counterService.increment();

    return { counter: value, message: "Hello from ITMO" };
  }
}
