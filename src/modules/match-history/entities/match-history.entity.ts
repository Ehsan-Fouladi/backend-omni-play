import { Auth } from 'src/modules/auth/entities/auth.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('match_history')
@Index(['user_id'])
@Index(['match_id'])
export class MatchHistory {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'int' })
  user_id: number;

  @ManyToOne(() => Auth, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: Auth;

  @Column({ type: 'varchar', length: 50, nullable: true })
  match_id: string | null;

  @Column({ type: 'int', default: 0 })
  kills: number;

  @Column({ type: 'int', default: 0 })
  deaths: number;

  @Column({ type: 'int', default: 0 })
  xp_earned: number;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}
