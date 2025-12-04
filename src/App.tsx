import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { fetchExchangeRates } from './services/cnbApi';
import { CurrencyList } from './components/currencyList';
import { ConverterForm } from './components/convertForm';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #e8f0f8 0%, #f5f8fc 100%);
  padding: 32px 16px;
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const MainTitle = styled.h1`
  font-size: 36px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 32px;
  color: #11457E;
  text-shadow: 0 2px 4px rgba(17, 69, 126, 0.1);
`;

const LoadingText = styled.div`
  text-align: center;
  padding: 32px;
  color: #11457E;
  font-size: 18px;
`;

const ErrorContainer = styled.div`
  background-color: #fff5f5;
  border: 2px solid #D7141A;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
  color: #D7141A;
  font-weight: 500;
`;

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['exchangeRates'],
    queryFn: fetchExchangeRates,
  });

 
  return (
    <AppContainer>
      <ContentWrapper>
        <MainTitle>🇨🇿 Czech Exchange Rates</MainTitle>
        
        {isLoading && (
          <LoadingText>Loading exchange rates...</LoadingText>
        )}
        
        {error && (
          <ErrorContainer>
            Error loading exchange rates. Please try again later.
          </ErrorContainer>
        )}
        
        {data && (
          <>
            <CurrencyList currencies={data?.currencies} date={data?.date} />
            <ConverterForm currencies={data?.currencies} />
          </>
        )}
      </ContentWrapper>
    </AppContainer>
  );
}

export default App;