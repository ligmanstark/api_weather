import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity("weather_cache")
@Index(["city", "hourBucket"], { unique: true })
export class WeatherCache {
  @PrimaryGeneratedColumn()
  public id!: number;

  @Column({ type: "varchar", length: 255 })
  public city!: string;

  @Column("double precision")
  public latitude!: number;

  @Column("double precision")
  public longitude!: number;

  @Column("jsonb")
  public data!: object;

  @CreateDateColumn({ type: "timestamptz" })
  public created_at!: Date;

  @Column({ type: "timestamptz" })
  public hourBucket!: Date;
}
