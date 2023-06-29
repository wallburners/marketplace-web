import React from "react";
import style from "./Icon.module.scss";
import Image from "next/image";
import PencilSvg from 'app/assets/img/icon/pencil.svg';
import MenuSvg from 'app/assets/img/icon/menu.svg';
import EtherscanSvg from 'app/assets/img/icon/etherscan.svg';
import UnsafeSvg from 'app/assets/img/icon/unsafe.svg';
import CheckSvg from 'app/assets/img/icon/check.svg';
import InstagramSvg from 'app/assets/img/icon/instagram.svg';
import FacebookSvg from 'app/assets/img/icon/facebook.svg';
import DiscordSvg from 'app/assets/img/icon/discord.svg';
import TwitterSvg from 'app/assets/img/icon/twitter.svg';
import LinkedinSvg from 'app/assets/img/icon/linkedin.svg';
import PinterestSvg from 'app/assets/img/icon/pinterest.svg';
import CloseSvg from 'app/assets/img/icon/close.svg';
import RedcloseSvg from 'app/assets/img/icon/redclose.svg';
import EyeSvg from 'app/assets/img/icon/eye.svg';
import EyeoffSvg from 'app/assets/img/icon/eyeoff.svg';
import MoreVerticalSvg from 'app/assets/img/icon/more-vertical.svg';
import BurnBlackSvg from 'app/assets/img/icon/burn-black.svg';
import ShareSvg from 'app/assets/img/icon/share.svg';
import HeartActiveSvg from 'app/assets/img/icon/heart_active.svg';
import HeartInactiveSvg from 'app/assets/img/icon/heart_inactive.svg';
import WebsiteSvg from 'app/assets/img/icon/website.svg';
import ChevronDownSvg from 'app/assets/img/icon/chevron-down.svg';
import MapPinSvg from 'app/assets/img/icon/map-pin.svg';
import EmailSvg from 'app/assets/img/icon/email.svg';
import LockSvg from 'app/assets/img/icon/lock.svg';
import UserSvg from 'app/assets/img/icon/user.svg';
import CloseRoundedSvg from 'app/assets/img/icon/close-rounded.svg';

const iconMapping = {
  'close-rounded': CloseRoundedSvg,
  'user': UserSvg,
  'lock': LockSvg,
  'email': EmailSvg,
  'map-pin': MapPinSvg,
  'chevron-down': ChevronDownSvg,
  'website': WebsiteSvg,
  'heart_inactive': HeartInactiveSvg,
  'heart_active': HeartActiveSvg,
  'share': ShareSvg,
  'burn-black': BurnBlackSvg,
  'more-vertical': MoreVerticalSvg,
  'eyeoff': EyeoffSvg,
  'eye': EyeSvg,
  'redclose': RedcloseSvg,
  'close': CloseSvg,
  'linkedin': LinkedinSvg,
  'twitter': TwitterSvg,
  'discord': DiscordSvg,
  'facebook': FacebookSvg,
  'instagram': InstagramSvg,
  'pinterest': PinterestSvg,
  'check': CheckSvg,
  'unsafe': UnsafeSvg,
  'etherscan': EtherscanSvg,
  'menu': MenuSvg,
  'pencil': PencilSvg,
}

export default React.forwardRef(({ name, pointer, onClick = () => {}, size = 24, children }, ref) => {
  const NamedIcon = iconMapping[name];
  return (
    <div
      ref={ref}
      className={`${style.icon} ${pointer && style.pointer}`}
      onClick={onClick}
      style={{ width: size + "px", height: size + "px" }}
    >
      { NamedIcon
        ? <NamedIcon />
        : <div>{`ADD ${name}.svg`}</div>
      }
    </div>
  );
});
