import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ReCAPTCHA from 'react-google-recaptcha';
import { getOrders } from '../services/api';
import './Login.css';

const USE_MOCK_DATA = process.env.REACT_APP_USE_MOCK_DATA === 'true';

const Login = () => {
  const [customerId, setCustomerId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const recaptchaRef = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!customerId.trim()) {
      setError('Por favor, insira seu ID de cliente');
      return;
    }

    // Skip CAPTCHA validation in mock mode
    const captchaToken = USE_MOCK_DATA ? 'mock_token' : recaptchaRef.current?.getValue();
    if (!captchaToken) {
      setError('Por favor, complete o CAPTCHA');
      return;
    }

    setLoading(true);

    try {
      const response = await getOrders(customerId, captchaToken);

      if (response.success && response.data.length > 0) {
        // Store customer ID and navigate to orders page
        sessionStorage.setItem('customerId', customerId);
        navigate('/orders', { state: { orders: response.data } });
      } else {
        setError('Nenhum pedido encontrado para este ID');
        if (!USE_MOCK_DATA) {
          recaptchaRef.current?.reset();
        }
      }
    } catch (err) {
      setError(err.message || 'Erro ao buscar pedidos. Tente novamente.');
      if (!USE_MOCK_DATA) {
        recaptchaRef.current?.reset();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Rastreamento de Pedidos B2B</h1>
        <p className="subtitle">Consulte o status dos seus pedidos</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="customerId">ID do Cliente</label>
            <input
              type="text"
              id="customerId"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              placeholder="Digite seu ID de cliente"
              disabled={loading}
              autoComplete="off"
            />
          </div>

          {!USE_MOCK_DATA && (
            <div className="captcha-container">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
                theme="light"
              />
            </div>
          )}

          {USE_MOCK_DATA && (
            <div className="mock-mode-notice">
              <p>🎨 Modo de design ativo - CAPTCHA desabilitado</p>
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Carregando...' : 'Consultar Pedidos'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
