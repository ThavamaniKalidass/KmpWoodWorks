import React, { useState, useEffect } from 'react';
import './Calculator.css';

const Calculator = ({ isOpen, onClose }) => {
    const [display, setDisplay] = useState('');
    const [price, setPrice] = useState('');
    const [total, setTotal] = useState(0);

    // Calculate total whenever display (sq ft) or price changes
    useEffect(() => {
        try {
            // Evaluate the expression in display for the total calculation if it's a valid number
            // If display contains operators, we might want to wait for '=' or evaluate distinct numbers.
            // For simplicity, let's treat "display" as the input string.
            // We'll trust the user to hit "=" to get the final Sq Ft.
            // But if they just type "100", that works too.
            const result = eval(display);
            if (!isNaN(result) && result !== Infinity) {
                const p = parseFloat(price) || 0;
                setTotal(result * p);
            }
        } catch (e) {
            // Incomplete expression, ignore
        }
    }, [display, price]);

    const handleButtonClick = (val) => {
        if (val === 'C') {
            setDisplay('');
            setTotal(0);
        } else if (val === '=') {
            try {
                // eslint-disable-next-line no-eval
                const result = eval(display).toString();
                setDisplay(result);
            } catch {
                setDisplay('Error');
            }
        } else {
            setDisplay(display + val);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="calculator-overlay" onClick={onClose}>
            <div className="calculator-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>
                <h3>Cost Estimator</h3>
                <div className="calc-form">

                    <div className="display-screen">
                        {display || '0'}
                    </div>

                    <div className="keypad-grid">
                        {['7', '8', '9', '/'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className="key-btn">{btn}</button>
                        ))}
                        {['4', '5', '6', '*'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className="key-btn">{btn}</button>
                        ))}
                        {['1', '2', '3', '-'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className="key-btn">{btn}</button>
                        ))}
                        {['C', '0', '=', '+'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className={`key-btn ${btn === '=' ? 'equals-btn' : ''} ${btn === 'C' ? 'clear-btn' : ''}`}>{btn}</button>
                        ))}
                    </div>

                    <div className="form-group" style={{ marginTop: '20px' }}>
                        <label>Price per Sq. Ft. (₹)</label>
                        <input
                            type="number"
                            placeholder="Enter Price/sqft"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>
                    <div className="result-group">
                        <label>Estimated Cost:</label>
                        <div className="total-price">
                            ₹ {total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Calculator;
