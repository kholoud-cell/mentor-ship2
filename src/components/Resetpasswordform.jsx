import React, { useState } from 'react';

const ResetPasswordForm = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <div className="form-wrapper">
      <div className="form-container">
        {/* العناوين العلوية */}
        <h2 className="form-title">Create new password!</h2>
        <p className="form-subtitle">Create a strong password</p>
        <p className="form-subtitle">Your new password must be different from previous one</p>

        <form className="password-form">
          {/* حقل كلمة المرور */}
          <div className="input-field-group">
            <label>Password</label>
            <div className="input-with-icon">
              <input 
                type="password" 
                placeholder="Enter password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="eye-icon">👁️</span>
            </div>
            <small className="helper-text">Must be at least 8 characterss</small>
          </div>

          {/* حقل تأكيد كلمة المرور */}
          <div className="input-field-group">
            <label>Confirm password</label>
            <div className="input-with-icon">
              <input 
                type="password" 
                placeholder="Confirm password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <span className="eye-icon">👁️</span>
            </div>
          </div>

          {/* خيار التذكر */}
          <div className="remember-me">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>

          {/* زر إعادة التعيين */}
          <button type="submit" className="submit-button">
            Reset password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordForm;