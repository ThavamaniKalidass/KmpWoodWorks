import React, { useState, useEffect, useRef } from 'react';
import './Calculator.css';

const Calculator = ({ isOpen, onClose }) => {
    const [display, setDisplay] = useState('');
    const [price, setPrice] = useState('');
    const [total, setTotal] = useState(0);
    const inputRef = useRef(null);

    // Calculate total whenever display (sq ft) or price changes
    useEffect(() => {
        try {
            const result = eval(display);
            if (!isNaN(result) && result !== Infinity) {
                const p = parseFloat(price) || 0;
                setTotal(result * p);
            }
        } catch (e) {
            // Incomplete expression, ignore
        }
    }, [display, price]);

    // Keep focus on input after button press
    const focusInput = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    const handleButtonClick = (val) => {
        const input = inputRef.current;
        if (!input) return;

        const start = input.selectionStart || 0;
        const end = input.selectionEnd || 0;

        // Helper to update display and cursor
        const updateValue = (newValue, newCursorPos) => {
            setDisplay(newValue);
            // Need to set selection range after formatting/render
            setTimeout(() => {
                if (inputRef.current) {
                    inputRef.current.setSelectionRange(newCursorPos, newCursorPos);
                    inputRef.current.focus();
                }
            }, 0);
        };

        if (val === 'C') {
            setDisplay('');
            setTotal(0);
            focusInput();
        } else if (val === 'DEL') {
            if (start === end && start > 0) {
                // Delete character before cursor
                const newValue = display.substring(0, start - 1) + display.substring(end);
                updateValue(newValue, start - 1);
            } else if (start !== end) {
                // Delete selection
                const newValue = display.substring(0, start) + display.substring(end);
                updateValue(newValue, start);
            } else {
                focusInput();
            }
        } else if (val === '=') {
            try {
                // eslint-disable-next-line no-eval
                const result = eval(display).toString();
                setDisplay(result);
                // Cursor at end after result
                setTimeout(() => {
                    if (inputRef.current) {
                        const len = result.length;
                        inputRef.current.setSelectionRange(len, len);
                    }
                }, 0);
            } catch {
                setDisplay('Error');
            }
        } else {
            // Insert character at cursor
            const newValue = display.substring(0, start) + val + display.substring(end);
            updateValue(newValue, start + 1);
        }
    };

    const handleInputChange = (e) => {
        // allow manual typing if user wants
        const val = e.target.value;
        // Basic validation could go here to allow only numbers/operators
        setDisplay(val);
    };

    if (!isOpen) return null;

    return (
        <div className="calculator-overlay" onClick={onClose}>
            <div className="calculator-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>
                <h3>Cost Estimator</h3>
                <div className="calc-form">

                    <input
                        ref={inputRef}
                        type="text"
                        className="display-screen-input"
                        value={display}
                        onChange={handleInputChange}
                        placeholder="0"
                        inputMode="none" /* Prevent virtual keyboard on mobile to use our keypad */
                    />

                    <div className="keypad-grid">
                        {['C', 'DEL', '/', '*'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className={`key-btn ${btn === 'C' ? 'clear-btn' : ''}`}>{btn}</button>
                        ))}
                        {['7', '8', '9', '-'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className="key-btn">{btn}</button>
                        ))}
                        {['4', '5', '6', '+'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className="key-btn">{btn}</button>
                        ))}
                        {['1', '2', '3', '='].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className={`key-btn ${btn === '=' ? 'equals-btn' : ''}`}>{btn}</button>
                        ))}
                        {['0', '.'].map(btn => (
                            <button key={btn} onClick={() => handleButtonClick(btn)} className={`key-btn ${btn === '0' ? 'span-two' : 'span-two'}`}>{btn}</button>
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
