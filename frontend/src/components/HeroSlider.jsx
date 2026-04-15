import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { sliderItems } from '../data';

const HeroSlider = () => {
    const navigate = useNavigate();

    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: false,
        fade: true,
    };

    return (
        <div style={{
            width: '100%',
            overflow: 'hidden',
            marginBottom: '40px',
            borderRadius: '16px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
        }}>
            <Slider {...settings}>
                {sliderItems.map((slide) => (
                    <div key={slide.id}>
                        <div style={{
                            position: 'relative',
                            height: '500px',
                            /* Darker gradient for much better text contrast */
                            backgroundImage: `linear-gradient(90deg, rgba(11,12,15,0.95) 0%, rgba(11,12,15,0.7) 40%, rgba(11,12,15,0) 100%), url(${slide.img})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            margin: 0
                        }}>
                            {/* Inner Container aligning to the Header logo */}
                            <div className="container flex-start" style={{ height: '100%' }}>
                                <div style={{
                                    color: '#fff',
                                    maxWidth: '600px',
                                    animation: 'fadeInLeft 1s ease-out'
                                }}>
                                    <h1 style={{
                                        fontSize: '56px',
                                        fontWeight: '900',
                                        marginBottom: '16px',
                                        lineHeight: '1.1',
                                        letterSpacing: '-0.03em',
                                        color: '#fff'
                                    }}>
                                        {slide.title}
                                    </h1>
                                    <p style={{
                                        fontSize: '20px',
                                        marginBottom: '40px',
                                        opacity: '0.9',
                                        color: 'var(--text-secondary)',
                                        lineHeight: '1.6'
                                    }}>
                                        {slide.desc}
                                    </p>
                                    <Button
                                        type="primary"
                                        size="large"
                                        onClick={() => navigate('/deals')}
                                        style={{
                                            height: '52px',
                                            fontSize: '16px',
                                            padding: '0 40px',
                                            background: 'var(--accent)',
                                            borderColor: 'var(--accent)',
                                            color: '#000',
                                            fontWeight: '800',
                                            borderRadius: '8px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            letterSpacing: '0.3px',
                                            boxShadow: '0 8px 24px rgba(245,197,24,0.3)'
                                        }}
                                    >
                                        Shop the Deal ›
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default HeroSlider;
