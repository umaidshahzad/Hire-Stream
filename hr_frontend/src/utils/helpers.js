// Format date to readable format
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

// Format date with time
export const formatDateTime = (date) => {
    return new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

// Truncate text
export const truncateText = (text, length = 50) => {
    if (text.length > length) {
        return text.substring(0, length) + '...';
    }
    return text;
};

// Get initials from name
export const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
};

// Capitalize first letter
export const capitalize = (text) => {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

// Validate email
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Get status color
export const getStatusColor = (status) => {
    const colors = {
        applied: '#3b82f6',
        reviewed: '#8b5cf6',
        shortlisted: '#ec4899',
        interviewed: '#f59e0b',
        rejected: '#ef4444',
        hired: '#10b981',
        active: '#10b981',
        inactive: '#6b7280',
        closed: '#6b7280'
    };
    return colors[status?.toLowerCase()] || '#64748b';
};
