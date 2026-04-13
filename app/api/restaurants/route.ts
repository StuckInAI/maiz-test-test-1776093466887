import { NextRequest, NextResponse } from 'next/server';
import { restaurants } from '../../../data/restaurants';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  const category = searchParams.get('category');

  let result = [...restaurants];

  if (q) {
    const query = q.toLowerCase();
    result = result.filter(
      r =>
        r.name.toLowerCase().includes(query) ||
        r.cuisine.toLowerCase().includes(query) ||
        r.location.toLowerCase().includes(query)
    );
  }

  if (category) {
    result = result.filter(r => r.category.includes(category));
  }

  return NextResponse.json({ data: result, total: result.length });
}
