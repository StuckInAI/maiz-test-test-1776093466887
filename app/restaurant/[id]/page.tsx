import { getRestaurantById } from '../../../data/restaurants';
import RestaurantDetailClient from '../../../components/RestaurantDetailClient';
import Navbar from '../../../components/Navbar';
import { notFound } from 'next/navigation';

export default function RestaurantDetailPage({ params }: { params: { id: string } }) {
  const restaurant = getRestaurantById(params.id);
  if (!restaurant) notFound();

  return (
    <>
      <Navbar />
      <RestaurantDetailClient restaurant={restaurant} />
    </>
  );
}
