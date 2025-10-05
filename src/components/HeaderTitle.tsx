import React from 'react';
import {Text} from 'react-native';
import {useTranslation} from 'react-i18next';

const HeaderTitle: React.FC = () => {
  const {t} = useTranslation();
  return <Text style={{fontWeight: 'bold'}}>{t('home.title')}</Text>;
};

export default HeaderTitle;
