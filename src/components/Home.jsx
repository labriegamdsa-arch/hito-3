import Header from './Header'
import CardPizza from './CardPizza'
import {pizzas} from '../Pizzas'

const Home = () => {
  return (
    <>
      <Header />

      <main className="container my-5">
        <div className="d-flex flex-wrap justify-content-center gap-4">
          {pizzas.map((pizza) => (
            <CardPizza
              key={pizza.id}
              name={pizza.name}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
            />
          ))}
        </div>
      </main>
    </>
  )
}

export default Home
