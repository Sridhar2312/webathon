import React from 'react';
import Hero from '../components/home/Hero';
import StatsCounter from '../components/home/StatsCounter';
import CategoryScroll from '../components/home/CategoryScroll';
import SustainabilityAwareness from '../components/home/SustainabilityAwareness';

const Home = () => {
    return (
        <>
            <Hero />
            <StatsCounter />
            <CategoryScroll />
            <SustainabilityAwareness />
        </>
    );
};

export default Home;
