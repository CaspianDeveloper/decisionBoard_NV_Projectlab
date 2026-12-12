export const MAX_LENGTH = 60;

// Xəta varsa mesaj qaytarır, yoxdursa null.
export function validateText(value , existing = []) {
    const text = value.trim();

    if (!text) return "This field cannot be empty.";
    if (text.length > MAX_LENGTH) return `Max ${MAX_LENGTH} characters.`;

    const isDuplicate = existing.some(
        (item) => item.trim().toLowerCase() === text.toLowerCase(1)
    );

    if (isDuplicate) return "This already exists.";

    return null;
};