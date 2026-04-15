import { useState, useEffect } from 'react';
import { Checkbox, Slider, Card, Typography, Divider, Rate, Button } from 'antd';
import { FilterOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const FilterSidebar = ({ onFilterChange }) => {
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [priceRange, setPriceRange] = useState([0, 2500]);
    const [selectedRating, setSelectedRating] = useState(0);

    const categories = [
        { label: 'Electronics', value: 'electronics' },
        { label: 'Accessories', value: 'accessories' },
        { label: 'Wearables', value: 'wearables' },
        { label: 'Gaming', value: 'gaming' },
        { label: 'Storage', value: 'storage' },
        { label: 'Smart Home', value: 'smart-home' },
        { label: 'Furniture', value: 'furniture' }
    ];

    useEffect(() => {
        onFilterChange({
            categories: selectedCategories,
            priceRange,
            rating: selectedRating
        });
    }, [selectedCategories, priceRange, selectedRating]);

    const handleCategoryChange = (checkedValues) => {
        setSelectedCategories(checkedValues);
    };

    const clearFilters = () => {
        setSelectedCategories([]);
        setPriceRange([0, 2500]);
        setSelectedRating(0);
    };

    return (
        <Card
            style={{
                position: 'sticky',
                top: '20px',
                maxHeight: 'calc(100vh - 40px)',
                overflowY: 'auto'
            }}
            title={
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FilterOutlined />
                    <span>Filters</span>
                </div>
            }
            extra={
                <Button type="link" size="small" onClick={clearFilters}>
                    Clear All
                </Button>
            }
        >
            {/* Categories */}
            <div style={{ marginBottom: '24px' }}>
                <Title level={5}>Category</Title>
                <Checkbox.Group
                    options={categories}
                    value={selectedCategories}
                    onChange={handleCategoryChange}
                    style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                />
            </div>

            <Divider />

            {/* Price Range */}
            <div style={{ marginBottom: '24px' }}>
                <Title level={5}>Price Range</Title>
                <Slider
                    range
                    min={0}
                    max={2500}
                    value={priceRange}
                    onChange={setPriceRange}
                    tooltip={{
                        formatter: (value) => `₹${value}`
                    }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                    <Text>₹{priceRange[0]}</Text>
                    <Text>₹{priceRange[1]}</Text>
                </div>
            </div>

            <Divider />

            {/* Customer Ratings */}
            <div style={{ marginBottom: '24px' }}>
                <Title level={5}>Customer Ratings</Title>
                {[4, 3, 2, 1].map((rating) => (
                    <div
                        key={rating}
                        onClick={() => setSelectedRating(rating)}
                        style={{
                            padding: '8px',
                            cursor: 'pointer',
                            borderRadius: '4px',
                            background: selectedRating === rating ? '#f0f2f5' : 'transparent',
                            marginBottom: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <Rate disabled defaultValue={rating} style={{ fontSize: '14px' }} />
                        <Text type="secondary">& Up</Text>
                    </div>
                ))}
            </div>

            <Divider />

            {/* Availability */}
            <div>
                <Title level={5}>Availability</Title>
                <Checkbox>In Stock</Checkbox>
            </div>
        </Card>
    );
};

export default FilterSidebar;
