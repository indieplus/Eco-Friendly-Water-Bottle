const User = require('../models/User');

const cleanupExpiredSessions = async () => {
  try {
    // Clean up expired password reset tokens
    const expiredPasswordResets = await User.updateMany(
      {
        passwordResetExpires: { $lt: new Date() }
      },
      {
        $unset: {
          passwordResetToken: 1,
          passwordResetExpires: 1
        }
      }
    );

    // Clean up expired email verification tokens
    const expiredEmailVerifications = await User.updateMany(
      {
        emailVerificationExpires: { $lt: new Date() }
      },
      {
        $unset: {
          emailVerificationToken: 1,
          emailVerificationExpires: 1
        }
      }
    );

    console.log(`🧹 Cleaned up ${expiredPasswordResets.modifiedCount} expired password reset tokens`);
    console.log(`🧹 Cleaned up ${expiredEmailVerifications.modifiedCount} expired email verification tokens`);
  } catch (error) {
    console.error('❌ Session cleanup failed:', error);
  }
};

module.exports = { cleanupExpiredSessions };