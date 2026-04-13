import { NextRequest, NextResponse } from 'next/server';
import { getRestaurantById } from '../../../../data/restaurants';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const restaurant = getRestaurantById(params.id);
  if (!restaurant) {
    return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
  }
  return NextResponse.json({ data: restaurant });
}
