import { TOUR_CATEGORIES } from './tourCatalogue'

// Keep existing Pearl URLs while using the partner's IDs for catalogue relationships.
const existingSlugs: Record<string, string> = {
  'eco-1': 'eco', 'eco-2': 'natures-treasures', 'beach-1': 'south-coast',
  'cultural-1': 'cultural', 'cultural-2': 'kandy-highlands', 'adventure-1': 'adventure',
}
export const tours = TOUR_CATEGORIES.flatMap(category =>
  category.subTours.map(tour => ({
    ...tour,
    slug: existingSlugs[tour.id] ?? tour.id,
    category: category.title,
    categoryId: category.id,
  }))
)
export type Tour = typeof tours[number]
