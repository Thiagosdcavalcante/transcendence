import React from 'react';
import { BsBoxArrowRight, BsEyeFill, BsPersonFillGear } from 'react-icons/bs';
import transLogo from '../../assets/logo/trans_logo.png';
import CircleButton from '../elements/CircleButton';

const avatarContext = require.context('../../assets/profile', false, /\.(png|jpe?g|webp)$/);
const AVATAR_OPTIONS = avatarContext
  .keys()
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((key) => {
    const moduleValue = avatarContext(key);
    return moduleValue?.default || moduleValue;
  });

function HomeHeader({ initials, profileImage, onGoToProfile, onGoToEditProfile,onLogout }) {
  const resolveAvatarUrl = (avatarValue) => {
    if (!avatarValue) return '';
    if (typeof avatarValue === 'string') return avatarValue;
    if (typeof avatarValue === 'object' && avatarValue?.default) return avatarValue.default;
    return '';
  };

  const resolveAvatarFromProfilePic = (profilePic) => {
    const numericPic = Number(profilePic);
    if (!Number.isInteger(numericPic) || numericPic < 1 || numericPic > AVATAR_OPTIONS.length) return '';
    return AVATAR_OPTIONS[numericPic - 1] || '';
  };

  let avatarSrc = '';
  if (profileImage) {
    avatarSrc = resolveAvatarUrl(profileImage) || resolveAvatarFromProfilePic(profileImage);
  }

  return (
    <header className="App-header App-header-home">
      <div className="header-user-slot" aria-label="Imagem do usuario">
        {avatarSrc ? (
          <img className="header-user-image" src={avatarSrc} alt="Foto do usuario" />
        ) : (
          <span className="header-user-fallback" aria-hidden="true">{initials}</span>
        )}
      </div>

      <img className="home-header-logo header-center-item" src={transLogo} alt="Transcendence" />

      <div className="home-header-actions" aria-label="Acoes da home" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
        <CircleButton
          icon={<BsEyeFill size={32} aria-hidden="true" />}
          tooltip="Ver perfil público"
          title="Ver perfil público"
          onClick={onGoToProfile}
          color={{
            background: 'var(--card)',
            color: 'var(--accent)',
            borderColor: '#c3ddb7',
            hoverBackground: 'var(--card)',
            hoverColor: 'var(--accent-dark)',
            hoverBorderColor: '#a9cda0',
            shadow: '0 4px 10px rgba(11, 46, 29, 0.18)'
          }}
          size={48}
        />
        <CircleButton
          icon={<BsPersonFillGear size={32} aria-hidden="true" />}
          tooltip="Editar perfil"
          title="Editar perfil"
          onClick={onGoToEditProfile}
          color={{
            background: 'var(--card)',
            color: 'var(--accent)',
            borderColor: '#c3ddb7',
            hoverBackground: 'var(--card)',
            hoverColor: 'var(--accent-dark)',
            hoverBorderColor: '#a9cda0',
            shadow: '0 4px 10px rgba(11, 46, 29, 0.18)'
          }}
          size={48}
        />
        <CircleButton
          icon={<BsBoxArrowRight size={32} aria-hidden="true" />}
          tooltip="Sair"
          title="Sair"
          onClick={onLogout}
          color={{
            background: '#d42929',
            color: '#ffffff',
            borderColor: '#b91c1c',
            hoverBackground: '#c72222',
            hoverColor: '#ffffff',
            hoverBorderColor: '#991b1b'
          }}
          size={48}
        />
      </div>
    </header>
  );
}

export default HomeHeader;
