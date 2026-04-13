import { NextRequest, NextResponse } from 'next/server';
import { getMenuByRestaurant } from '../../../../data/menu';

export async function GET(request: NextRequest, { params }: { params: { restaurantId: string } }) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  let menu = getMenuByRestaurant(params.restaurantId);
  if (category) {
    menu = menu.filter(m => m.category === category);
  }
  return NextResponse.json({ data: menu });
}
