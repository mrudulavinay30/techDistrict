import { useEffect, useState } from 'react';
import { Table, Tag, Button, Typography } from 'antd';
import api from '../services/api';
import { Link } from 'react-router-dom';

const { Title } = Typography;

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/myorders');
                setOrders(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const columns = [
        {
            title: 'ID',
            dataIndex: '_id',
            key: '_id',
        },
        {
            title: 'Date',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (text) => text.substring(0, 10),
        },
        {
            title: 'Total',
            dataIndex: 'totalPrice',
            key: 'totalPrice',
            render: (text) => `₹${text}`,
        },
        {
            title: 'Paid',
            dataIndex: 'isPaid',
            key: 'isPaid',
            render: (isPaid) => (
                <Tag color={isPaid ? 'green' : 'red'}>{isPaid ? 'Paid' : 'Not Paid'}</Tag>
            ),
        },
        {
            title: 'Delivered',
            dataIndex: 'isDelivered',
            key: 'isDelivered',
            render: (isDelivered) => (
                <Tag color={isDelivered ? 'green' : 'red'}>{isDelivered ? 'Delivered' : 'Not Delivered'}</Tag>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Link to={`/order/${record._id}`}>
                    <Button size="small">Details</Button>
                </Link>
            ),
        },
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Title level={2}>My Orders</Title>
            <Table dataSource={orders} columns={columns} rowKey="_id" loading={loading} />
        </div>
    );
};

export default Orders;
