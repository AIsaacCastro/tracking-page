import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getOrderItems } from '../services/api';
import './OrderDetails.css';

const OrderDetails = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [orderData, setOrderData] = useState(null);
  const customerId = sessionStorage.getItem('customerId');

  useEffect(() => {
    if (!customerId) {
      navigate('/');
      return;
    }

    fetchOrderDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, customerId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getOrderItems(orderId, customerId);

      if (response.success) {
        setOrderData(response.data);
      } else {
        setError('Erro ao carregar detalhes do pedido');
      }
    } catch (err) {
      setError(err.message || 'Erro ao carregar detalhes do pedido');
    } finally {
      setLoading(false);
    }
  };

  const handleBackClick = () => {
    navigate('/orders');
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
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

  const calculateTotal = () => {
    if (!orderData?.items) return 0;
    return orderData.items.reduce((sum, item) => sum + parseFloat(item.totalPrice), 0);
  };

  if (loading) {
    return (
      <div className="order-details-container">
        <div className="loading">Carregando...</div>
      </div>
    );
  }

  if (error || !orderData) {
    return (
      <div className="order-details-container">
        <div className="error-box">
          <p>{error || 'Pedido não encontrado'}</p>
          <button onClick={handleBackClick} className="back-btn">
            Voltar para Pedidos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-details-container">
      <div className="order-details-header">
        <button onClick={handleBackClick} className="back-btn">
          ← Voltar
        </button>
      </div>

      <div className="order-details-content">
        <div className="order-info-card">
          <h1>Pedido #{orderData.order.id}</h1>
          <div className="order-info-grid">
            <div className="info-item">
              <span className="info-label">Marca:</span>
              <span className="info-value">{orderData.order.marca}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status:</span>
              {getStatusBadge(orderData.order.status)}
            </div>
            <div className="info-item">
              <span className="info-label">Data de Expedição:</span>
              <span className="info-value">{formatDate(orderData.order.dataExpedicao)}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Data de Entrega:</span>
              <span className="info-value">{formatDate(orderData.order.dataEntrega)}</span>
            </div>
          </div>
        </div>

        <div className="items-card">
          <h2>Itens do Pedido</h2>
          {orderData.items.length === 0 ? (
            <p className="no-items">Nenhum item encontrado</p>
          ) : (
            <>
              <div className="items-table-container">
                <table className="items-table">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Produto</th>
                      <th>Quantidade</th>
                      <th>Preço Unit.</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderData.items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.productCode}</td>
                        <td>{item.productName}</td>
                        <td>{item.quantity}</td>
                        <td>{formatCurrency(item.unitPrice)}</td>
                        <td className="total-cell">{formatCurrency(item.totalPrice)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="order-total">
                <span>Total do Pedido:</span>
                <span className="total-value">{formatCurrency(calculateTotal())}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
