import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import { User } from '../types';
import { trendingInterests } from '../data/mockData';

interface EditProfileModalProps {
  isOpen: boolean;
  user: User;
  onClose: () => void;
  onSave: (updatedUser: Partial<User>) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  user,
  onClose,
  onSave
}) => {
  const [formData, setFormData] = useState({
    username: user.username,
    bio: user.bio,
    link: user.link,
    interests: user.interests,
    profileImage: user.profileImage
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInterest = (interest: string) => {
    const currentInterests = formData.interests;
    if (currentInterests.includes(interest)) {
      handleInputChange('interests', currentInterests.filter(i => i !== interest));
    } else if (currentInterests.length < 5) {
      handleInputChange('interests', [...currentInterests, interest]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="neobrutalist-card p-6 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Edit Profile</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col items-center mb-6">
            <img
              src={formData.profileImage}
              alt="Profile"
              className="w-20 h-20 rounded-full border-4 border-[var(--text-primary)] mb-3"
            />
            <button
              type="button"
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              disabled
            >
              <Upload size={16} />
              Change Photo (Coming Soon)
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              placeholder="Your username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg h-24 resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Website</label>
            <input
              type="text"
              value={formData.link}
              onChange={(e) => handleInputChange('link', e.target.value)}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              placeholder="your-website.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Interests ({formData.interests.length}/5)
            </label>
            <div className="mb-3">
              <div className="flex flex-wrap gap-2">
                {formData.interests.map(interest => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className="px-3 py-1 bg-[var(--accent)] text-white rounded-full text-sm font-medium border-2 border-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    #{interest} ×
                  </button>
                ))}
              </div>
            </div>
            
            <div className="max-h-32 overflow-y-auto border-2 border-[var(--border)] rounded-lg p-3">
              <div className="flex flex-wrap gap-2">
                {trendingInterests
                  .filter(interest => !formData.interests.includes(interest))
                  .map(interest => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      disabled={formData.interests.length >= 5}
                      className={`px-3 py-1 rounded-full text-sm border-2 transition-colors ${
                        formData.interests.length >= 5
                          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                          : 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/20 hover:bg-[var(--accent)]/20'
                      }`}
                    >
                      #{interest}
                    </button>
                  ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="neobrutalist-button flex-1 py-3 rounded-lg font-semibold"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};