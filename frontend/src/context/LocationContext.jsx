import { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const useLocation = () => {
    const context = useContext(LocationContext);
    if (!context) {
        throw new Error('useLocation must be used within LocationProvider');
    }
    return context;
};

export const LocationProvider = ({ children }) => {
    const [location, setLocation] = useState(() => {
        const saved = localStorage.getItem('userLocation');
        return saved ? JSON.parse(saved) : { city: 'Bengaluru', country: 'India' };
    });

    useEffect(() => {
        localStorage.setItem('userLocation', JSON.stringify(location));
    }, [location]);

    const updateLocation = (newLocation) => {
        setLocation(newLocation);
    };

    return (
        <LocationContext.Provider value={{ location, updateLocation }}>
            {children}
        </LocationContext.Provider>
    );
};

export default LocationContext;
