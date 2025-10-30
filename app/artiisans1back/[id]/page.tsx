import { getArtisanById, getPublicUrl } from '../../../lib/artisanService'

interface ArtisanDetailProps {
  params: { id: string }
}

export default async function ArtisanDetail({ params }: ArtisanDetailProps) {
  const artisan = await getArtisanById(params.id)

  if (!artisan) return <p>Artisan not found</p>

  return (
    <div>
      <h1>{artisan.name}</h1>
      <p>Craft: {artisan.craft}</p>
      <p>State: {artisan.state}</p>
      <p>City: {artisan.city}</p>
      <p>Email: {artisan.contact_email}</p>
      <p>Phone: {artisan.contact_phone}</p>
      {artisan.image_url && <img src={getPublicUrl(artisan.image_url)} alt={artisan.name} width={150} />}
    </div>
  )
}
