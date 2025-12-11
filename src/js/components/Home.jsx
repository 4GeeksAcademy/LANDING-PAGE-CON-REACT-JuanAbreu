import React from "react";
import { Navbar } from "./Navbar";
import { Card } from "./Card";
import { Jumbotron } from "./Jumbotron";




//create your first component
const Home = () => {
	const pokemones = [
		{
			id: 1,
			nombre: "Venusaur",
			Elemento: "Planta",
			Habilidades: [
				"Ride",
				"rock smash",
				"Cut"
			],
			imagen: "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/003.png",
			clan: "Naturia"
		},
		{
			id: 2,
			nombre: "Pidgeot",
			Elemento: "Volador",
			Habilidades: [
				"Fly",
				"Headbutt",
			],
			imagen: "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/018.png",
			clan: "Wingeon"
		},
		{
			id: 3,
			nombre: "Blastoise",
			Elemento: "Agua",
			Habilidades: [
				"Surf",
				"Dig",
				"Strength"
			],
			imagen: "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/009.png",
			clan: "Seavell"
		},
		{
			id: 4,
			nombre: "Gardevoir",
			Elemento: "psíquico",
			Habilidades: [
				"Teleport",
				"Light",
				"Blink"
			],
			imagen: "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/282.png",
			clan: "Psycraft"
		}
		
	]

	return (
		<>
			<Navbar />
			<Jumbotron/>
			<div className="container">
				<div className="row">
					
					{
						pokemones.map(pokemon => {
							return (
								<Card key={pokemon.id} pokemon={pokemon} />
							)
						}
						)
					}
				</div>
			</div>

		</>
	)
}
export default Home;