import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity("weather_history")
@Index(["city", "timestamp"])
export class WeatherHistory {
  @PrimaryGeneratedColumn()
  public id!: number;

  @Column({ type: "varchar", length: 255 })
  public city!: string;

  @Column("double precision")
  public latitude!: number;

  @Column("double precision")
  public longitude!: number;

  @Column("timestamptz")
  public timestamp!: Date; // конкретный час прогноза

  @Column("double precision", { nullable: true })
  public temperature!: number | null;

  @Column("double precision", { nullable: true })
  public precipitation!: number | null;

  @CreateDateColumn({ type: "timestamptz" })
  public created_at!: Date;
}
