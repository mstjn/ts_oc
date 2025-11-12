import Footer from '../components/layout/Footer'
import ShoppingList from '../components/ShoppingList'
import '../styles/Layout.css'
import type { CartItem, Plant } from '../types'


interface HomePageProps {
  cart: CartItem[]
  addToCart: (plant : Plant) => void
}

function HomePage({ cart, addToCart }: HomePageProps) {
	return (
		<div>
			<div className='lmj-layout-inner'>
				<ShoppingList cart={cart} addToCart={addToCart} />
			</div>
			<Footer />
		</div>
	)
}

export default HomePage 