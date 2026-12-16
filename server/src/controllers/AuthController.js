import UserModel from '../models/UserModel.js';
import { hashPassword, signAuthToken, verifyPassword } from '../utils/auth.js';
import { errorResponse, successResponse } from '../utils/response.js';

function sanitizeUser(user) {
  if (!user) return null;
  const { password_hash: _passwordHash, ...safe } = user;
  return safe;
}

export const register = async (req, res, next) => {
  try {
    const { nama_lengkap, username, email, password, no_telepon, kota } = req.body;
    const existing = await UserModel.findByEmail(email);
    if (existing) {
      return errorResponse(res, 'Email sudah terdaftar. Silakan masuk atau gunakan email lain.', 409);
    }

    const derivedUsername =
      (username && username.trim()) || nama_lengkap.trim().split(/\s+/)[0];

    const created = await UserModel.create({
      nama_lengkap: nama_lengkap.trim(),
      username: derivedUsername,
      email: email.trim().toLowerCase(),
      password_hash: hashPassword(password),
      no_telepon: (no_telepon || '').trim(),
      kota: (kota || '').trim(),
    });

    const token = signAuthToken({
      sub: created.id,
      email: created.email,
      role: created.role,
    });

    return successResponse(
      res,
      { user: created, token },
      'Pendaftaran akun berhasil',
      201
    );
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findByEmail(email);
    if (!user || !verifyPassword(password, user.password_hash)) {
      return errorResponse(res, 'Email atau kata sandi tidak sesuai.', 401);
    }

    const safeUser = sanitizeUser(user);
    const token = signAuthToken({
      sub: safeUser.id,
      email: safeUser.email,
      role: safeUser.role,
    });

    return successResponse(res, { user: safeUser, token }, 'Berhasil masuk ke akun');
  } catch (error) {
    return next(error);
  }
};

export const logout = (_req, res) =>
  successResponse(res, { loggedOut: true }, 'Anda berhasil keluar dari akun');

export const getProfile = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.user.id);
    if (!user) {
      return errorResponse(res, 'Pengguna tidak ditemukan.', 404);
    }
    return successResponse(res, user, 'Data profil berhasil diambil');
  } catch (error) {
    return next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const current = await UserModel.findById(req.user.id);
    if (!current) {
      return errorResponse(res, 'Pengguna tidak ditemukan.', 404);
    }

    const updated = await UserModel.updateProfile(req.user.id, {
      nama_lengkap: (req.body.nama_lengkap ?? current.nama_lengkap).trim(),
      username: (req.body.username ?? current.username ?? '').trim(),
      no_telepon: (req.body.no_telepon ?? current.no_telepon ?? '').trim(),
      kota: (req.body.kota ?? current.kota ?? '').trim(),
      bio: (req.body.bio ?? current.bio ?? '').trim(),
      preferensi_zakat: req.body.preferensi_zakat || current.preferensi_zakat || 'penghasilan',
    });

    return successResponse(res, updated, 'Profil berhasil diperbarui');
  } catch (error) {
    return next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { password_lama, password_baru } = req.body;
    const user = await UserModel.findByIdWithPassword(req.user.id);
    if (!user) {
      return errorResponse(res, 'Pengguna tidak ditemukan.', 404);
    }

    if (!verifyPassword(password_lama, user.password_hash)) {
      return errorResponse(res, 'Kata sandi saat ini tidak sesuai.', 400);
    }

    await UserModel.updatePassword(req.user.id, hashPassword(password_baru));
    return successResponse(res, { updated: true }, 'Kata sandi berhasil diperbarui');
  } catch (error) {
    return next(error);
  }
};

export const AuthController = {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  changePassword,
};

export default AuthController;
