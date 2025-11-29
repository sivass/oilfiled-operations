export type WellStatusType = 'active' | 'maintenance' | 'offline'

export interface WellStatusPoint {
  status: WellStatusType
  count: number
}

export class WellStatusAggregate {
  public readonly points: WellStatusPoint[];
  constructor( points: WellStatusPoint[]) {
    this.points = points;
    if (!points.length) {
      throw new Error('At least one well status point is required')
    }
  }

  get total(): number {
    return this.points.reduce((acc, point) => acc + point.count, 0)
  }

  get uptimePercentage(): number {
    const active = this.points.find((point) => point.status === 'active')
    if (!active) {
      return 0
    }
    return Number(((active.count / this.total) * 100).toFixed(1))
  }
}

