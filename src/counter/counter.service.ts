import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Counter } from "./counter.entity";

@Injectable()
export class CounterService {
  constructor(
    @InjectRepository(Counter)
    private repo: Repository<Counter>,
  ) {}

  async increment() {
    let counter = await this.repo.findOne({ where: { id: 1 } });

    if (!counter) {
      counter = this.repo.create({ id: 1, value: 0 });
    }

    counter.value += 1;
    await this.repo.save(counter);

    return counter.value;
  }
}
