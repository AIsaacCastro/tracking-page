import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Orders.css';

const Orders = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const customerId = sessionStorage.getItem('customerId');

  useEffect(() => {
    if (!customerId) {
      navigate('/');
      return;
    }

    if (location.state?.orders) {
      setOrders(location.state.orders);
    } else {
      navigate('/');
    }
  }, [customerId, location, navigate]);

  const handleOrderClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('customerId');
    navigate('/');
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: 'Pendente', class: 'status-pending' },
      processing: { label: 'Processando', class: 'status-processing' },
      shipped: { label: 'Enviado', class: 'status-shipped' },
      delivered: { label: 'Entregue', class: 'status-delivered' },
      cancelled: { label: 'Cancelado', class: 'status-cancelled' },
    };

    const statusInfo = statusMap[status] || { label: status, class: '' };
    return <span className={`status-badge ${statusInfo.class}`}>{statusInfo.label}</span>;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="orders-container">
      <div className="orders-header">
        <div>
          <h1>Meus Pedidos</h1>
          <p className="customer-info">Cliente: {customerId}</p>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Sair
        </button>
      </div>

      <div className="orders-content">
        {orders.length === 0 ? (
          <div className="no-orders">
            <p>Nenhum pedido encontrado</p>
          </div>
        ) : (
          <div className="orders-table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Marca</th>
                  <th>Status</th>
                  <th>Data de Expedição</th>
                  <th>Data de Entrega</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <button
                        className="order-id-link"
                        onClick={() => handleOrderClick(order.id)}
                      >
                        #{order.id}
                      </button>
                    </td>
                    <td>{order.marca}</td>
                    <td>{getStatusBadge(order.status)}</td>
                    <td>{formatDate(order.dataExpedicao)}</td>
                    <td>{formatDate(order.dataEntrega)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
