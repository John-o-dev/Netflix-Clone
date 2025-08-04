import React, { useEffect, useState } from 'react';
import './App.css';
import Tmdb from './tmdb';
import MovieRow from './components/MovieRow';
import FeaturedMovie from './components/FeaturedMovie';
import Header from './components/Header';

export default () => {

    //nome da variável, função que ira setar informações na lista

    // Lista de filmes
    const [movieList, setMovieList] = useState([]);

    // Destaque
    const [featuredData, setFeaturedData] = useState(null);

    // Header scrool
    const [blackHeader, setBlackHeader] = useState(false);

    useEffect(() =>{
        const loadAll = async () => {
            // Pegando a lista TOTAL
            let list = await Tmdb.getHomeList();
            setMovieList(list);

            // Pegando o Featured/ Filme em destaque
            let originals = list.filter( i => i.slug === 'originals' );
            // Pegando um aleatório
            let randomChosen = Math.floor(Math.random() * (originals[0].items.results.length -1));
            let chosen = originals[0].items.results[randomChosen];
            let chosenInfo = await Tmdb.getMovieInfo(chosen.id, 'tv');
            setFeaturedData(chosenInfo);
        }
        loadAll();
    }, []);

    useEffect(() => {
        const scrollListener = () => {
            if(window.scrollY > 10) {
                setBlackHeader(true);
            } else {
                setBlackHeader(false);
            }
        }

        window.addEventListener('scroll', scrollListener);
        return () => {
            window.removeEventListener('scroll', scrollListener);
        }
    }, []);

    return (
        <div className='page'>

            <Header black={blackHeader} />
            
            {/* - Quando featuredData existir ou haver algum dado ai sim coloco o componente, e tambem mando os dados para o import.
                - Só quando estiver preenchido é que mostra na tela */}
            {featuredData &&
                <FeaturedMovie item={featuredData} />
            }

            <section className="lists">
                {movieList.map((item, key) => (
                    <MovieRow key={key} title={item.title} items={item.items} />
                ))}
            </section>

            <footer>
                Feito com carinho por Johnny Developer!<br/>
                Direitos de imagem para Netflix<br/>
                Dados pegos do site Themoviedb.org
            </footer>

            {movieList.length <= 0 &&
                <div className="loading">
                    <img src="https://media.filmelier.com/noticias/br/2020/03/Netflix_LoadTime.gif" alt="Carregando"/>
                </div>
            }
        </div>
    );
}

/*
EXPLICAÇÃO DE ARQUIVOS

    tmdb.js
        Arquivo que lida com qualquer tipo de requisição ao TMDB

EXPLICAÇÃO DO CÓDIGO

    useEffect
        Quando a tela carregar ira executar o código que estiver na função
    useState
        para salvar

MELHORIAS:
    TOUCH E CONTROLE DE TV
*/