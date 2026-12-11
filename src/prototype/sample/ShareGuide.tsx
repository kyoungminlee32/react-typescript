import { useCallback, useState } from 'react';
import { ThemeUtils } from '../../pages/Worklist/componentGuide/common/ThemeUtils';
import { UiLayer } from '../../pages/Worklist/componentGuide/common/UiLayer';
import { UiButton } from '../../pages/Worklist/componentGuide/common/UiButton';
import {
  ShareChannel,
  ShareItem,
  ShareList,
} from '../../pages/Worklist/componentGuide/lists/ShareList';

interface KakaoShareSendDefaultParams {
  objectType: 'feed';
  content: {
    title: string;
    description?: string;
    imageUrl: string;
    link: {
      mobileWebUrl: string;
      webUrl: string;
    };
  };
}

interface KakaoWindow extends Window {
  Kakao?: {
    isInitialized?: () => boolean;
    Share?: {
      sendDefault: (params: KakaoShareSendDefaultParams) => void;
    };
  };
}

const SHARE_ITEMS: ShareItem[] = [
  // 필요 시 SMS 항목 활성화:
  // { channel: 'sms', label: 'SMS', modifierClass: '-sms' },
  { channel: 'kakao', label: '카카오톡', modifierClass: '-kakao' },
  { channel: 'share', label: '공유하기', modifierClass: '-share' },
  { channel: 'facebook', label: '페이스북', modifierClass: '-facebook' },
  { channel: 'twitter', label: '트위터', modifierClass: '-twitter' },
  {
    channel: 'kakaostory',
    label: '카카오스토리',
    modifierClass: '-kakaostory',
  },
  { channel: 'clipboard', label: '복사', modifierClass: '-clipboard' },
];

const SHARE_TITLE = '공유할 콘텐츠 제목';
const SHARE_TEXT = '함께 확인해 보세요.';
const SHARE_IMAGE_URL = 'https://example.com/og-image.png';

const getShareUrl = () => {
  if (typeof window === 'undefined') return '';
  return window.location.href;
};

const copyToClipboard = async (text: string): Promise<boolean> => {
  if (!text) return false;

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // execCommand 폴백으로 진행
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
};

const openPopupUrl = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

const shareViaKakao = async (): Promise<string> => {
  const url = getShareUrl();
  const kakaoWindow = window as KakaoWindow;

  if (
    kakaoWindow.Kakao?.isInitialized?.() &&
    kakaoWindow.Kakao.Share?.sendDefault
  ) {
    kakaoWindow.Kakao.Share.sendDefault({
      objectType: 'feed',
      content: {
        title: SHARE_TITLE,
        description: SHARE_TEXT,
        imageUrl: SHARE_IMAGE_URL,
        link: {
          mobileWebUrl: url,
          webUrl: url,
        },
      },
    });
    return '카카오톡 공유 창을 열었습니다.';
  }

  const copied = await copyToClipboard(url);
  return copied
    ? '카카오톡 SDK 미초기화 상태로 링크를 복사했습니다.'
    : '카카오톡 공유를 사용할 수 없습니다.';
};

const shareViaWebOrCopy = async (): Promise<string> => {
  const url = getShareUrl();

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      await navigator.share({
        title: SHARE_TITLE,
        text: SHARE_TEXT,
        url,
      });
      return '시스템 공유 시트를 열었습니다.';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return '공유를 취소했습니다.';
      }
    }
  }

  const copied = await copyToClipboard(url);
  return copied
    ? '링크를 클립보드에 복사했습니다.'
    : '링크 복사에 실패했습니다.';
};

const shareViaFacebook = () => {
  const url = encodeURIComponent(getShareUrl());
  openPopupUrl(`https://www.facebook.com/sharer/sharer.php?u=${url}`);
  return '페이스북 공유 창을 열었습니다.';
};

const shareViaTwitter = () => {
  const url = encodeURIComponent(getShareUrl());
  const text = encodeURIComponent(`${SHARE_TITLE} ${SHARE_TEXT}`.trim());
  openPopupUrl(`https://twitter.com/intent/tweet?text=${text}&url=${url}`);
  return '트위터 공유 창을 열었습니다.';
};

const shareViaKakaoStory = () => {
  const url = encodeURIComponent(getShareUrl());
  const text = encodeURIComponent(SHARE_TITLE);
  openPopupUrl(`https://story.kakao.com/share?url=${url}&text=${text}`);
  return '카카오스토리 공유 창을 열었습니다.';
};

const shareViaSms = async (): Promise<string> => {
  const url = getShareUrl();
  const body = encodeURIComponent(`${SHARE_TITLE} ${url}`.trim());
  const isApple = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const separator = isApple ? '&' : '?';

  try {
    window.location.href = `sms:${separator}body=${body}`;
    return '문자(SMS) 앱을 호출했습니다.';
  } catch {
    const copied = await copyToClipboard(url);
    return copied
      ? 'SMS 실행이 어려워 링크를 복사했습니다.'
      : 'SMS 공유를 실행할 수 없습니다.';
  }
};

export const ShareGuide = () => {
  // 가이드 페이지 진입 시 기본으로 열려 있도록 true로 설정(닫힌 상태로 시작하려면 false)
  const [isOpen, setIsOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleConfirm = useCallback(() => {
    // 확인 버튼 클릭 시 처리할 로직이 있다면 여기에 추가
    setIsOpen(false);
  }, []);

  const handleShareClick = useCallback(async (channel: ShareChannel) => {
    let message = '';

    switch (channel) {
      case 'kakao':
        message = await shareViaKakao();
        break;
      case 'share':
        message = await shareViaWebOrCopy();
        break;
      case 'facebook':
        message = shareViaFacebook();
        break;
      case 'twitter':
        message = shareViaTwitter();
        break;
      case 'kakaostory':
        message = shareViaKakaoStory();
        break;
      case 'clipboard': {
        const copied = await copyToClipboard(getShareUrl());
        message = copied
          ? '링크를 클립보드에 복사했습니다.'
          : '링크 복사에 실패했습니다.';
        break;
      }
      // case 'sms':
      //   message = await shareViaSms();
      //   break;
    }

    setStatusMessage(message);
    setIsOpen(false);
  }, []);

  return (
    <>
      <div className='page'>
        <UiButton
          layout='inline'
          size='small'
          variant='outlined'
          text='레이어 열기'
          onClick={handleOpen}
        />
        <ThemeUtils />
        {statusMessage && <p role='status'>{statusMessage}</p>}
      </div>
      {isOpen && (
        <UiLayer
          open={isOpen}
          onClose={handleClose}
          onConfirm={handleConfirm}
          title='공유하기'
        >
          <ShareList items={SHARE_ITEMS} onShare={handleShareClick} />
        </UiLayer>
      )}
    </>
  );
};
