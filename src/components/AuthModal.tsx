import React, { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { AuthMode, User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  mode: AuthMode;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
  onRegister: (username: string, email: string, password: string) => void;
  onSwitchMode: (mode: AuthMode) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  mode,
  onClose,
  onLogin,
  onRegister,
  onSwitchMode
}) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setIsSubmitting(true);

    console.log('Form submitted:', { mode, formData: { ...formData, password: '[HIDDEN]' } });

    if (mode === 'login') {
      if (!formData.email || !formData.password) {
        setErrors(['please fill in all fields']);
        setIsSubmitting(false);
        return;
      }
      try {
        await onLogin(formData.email, formData.password);
      } catch (error) {
        console.error('Login error in modal:', error);
        setErrors([`Login failed: ${error}`]);
      }
    } else {
      const newErrors: string[] = [];
      
      if (!formData.username || !formData.email || !formData.password) {
        newErrors.push('please fill in all fields');
      }
      
      if (formData.password !== formData.confirmPassword) {
        newErrors.push('passwords do not match');
      }
      
      if (formData.password.length < 6) {
        newErrors.push('password must be at least 6 characters');
      }

      if (newErrors.length > 0) {
        setErrors(newErrors);
        setIsSubmitting(false);
        return;
      }

      try {
        await onRegister(formData.username, formData.email, formData.password);
      } catch (error) {
        console.error('Register error in modal:', error);
        setErrors([`Registration failed: ${error}`]);
      }
    }
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="neobrutalist-card p-6 rounded-lg max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {mode === 'login' ? 'welcome back!' : 'join tickr'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {errors.length > 0 && (
          <div className="mb-4 p-3 bg-red-100 border-2 border-red-400 rounded-lg">
            {errors.map((error, index) => (
              <p key={index} className="text-red-700 text-sm">{error}</p>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium mb-2">username</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                placeholder="choose a username"
                disabled={isSubmitting}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              placeholder="enter your email"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="neobrutalist-input w-full px-3 py-2 pr-10 rounded-lg"
                placeholder="enter your password"
                disabled={isSubmitting}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]"
                disabled={isSubmitting}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium mb-2">confirm password</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                placeholder="confirm your password"
                disabled={isSubmitting}
              />
            </div>
          )}

          <button
            type="submit"
            className="neobrutalist-button w-full py-3 rounded-lg font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'processing...' : (mode === 'login' ? 'sign in' : 'create account')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-[var(--text-secondary)]">
            {mode === 'login' ? "don't have an account?" : "already have an account?"}
          </p>
          <button
            onClick={() => onSwitchMode(mode === 'login' ? 'register' : 'login')}
            className="text-[var(--accent)] font-semibold hover:underline mt-1"
            disabled={isSubmitting}
          >
            {mode === 'login' ? 'sign up here' : 'sign in here'}
          </button>
        </div>
      </div>
    </div>
  );
};