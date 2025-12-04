import { useState } from 'react';
import styled from 'styled-components';
import type { Currency } from '../types/currency';

interface CurrencyListProps {
  currencies: Currency[];
  date: string;
}

const Container = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(17, 69, 126, 0.15);
  padding: 24px;
  margin-bottom: 32px;
  border-top: 4px solid #11457E;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: bold;
  margin: 0;
  color: #11457E;
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  color: #11457E;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease, color 0.2s ease;

  &:hover {
    color: #1a5a9e;
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ToggleIcon = styled.span`
  display: inline-block;
  font-size: 18px;
  font-weight: 300;
  width: 20px;
  text-align: center;
  transition: transform 0.2s ease;
`;

  
const ContentWrapper = styled.div<{ $isMinimized: boolean }>`
  max-height: ${props => props.$isMinimized ? '0' : '5000px'};
  overflow: hidden;
  transition: max-height 0.3s ease;
`;

const DateText = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 16px;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  background: linear-gradient(135deg, #D7141A 0%, #c01216 100%);
`;

const TableRow = styled.tr`
  &:hover {
    background-color: #e8f0f8;
  }
`;


const TableHeaderRow = styled.tr`
  /* No hover effect for header row */
`;

const TableHeader = styled.th`
  padding: 12px 24px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const TableCell = styled.td`
  padding: 12px 24px;
  font-size: 14px;
  color: #374151;
`;

const CodeCell = styled(TableCell)`
  font-weight: 600;
  color: #11457E;
`;

export const CurrencyList = ({ currencies, date }: CurrencyListProps) => {
  const [isMinimized, setIsMinimized] = useState(true);

  return (
    <Container>
      <HeaderRow>
        <Title>Exchange Rates</Title>
        <ToggleButton onClick={() => setIsMinimized(!isMinimized)}>
          <ToggleIcon>{isMinimized ? '+' : '−'}</ToggleIcon>
        </ToggleButton>
      </HeaderRow>
      <ContentWrapper $isMinimized={isMinimized}>
        <DateText>Date: {date}</DateText>
        <TableWrapper>
          <Table>
            <TableHead>
              <TableHeaderRow>
                <TableHeader>Currency</TableHeader>
                <TableHeader>Amount</TableHeader>
                <TableHeader>Rate (CZK)</TableHeader>
              </TableHeaderRow>
            </TableHead>
            <tbody>
              {currencies.map((currency) => (
                <TableRow key={currency.code}>
                  <CodeCell>{currency.code}</CodeCell>
                  <TableCell>{currency.amount}</TableCell>
                  <TableCell>{currency.rate.toFixed(4)}</TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </TableWrapper>
      </ContentWrapper>
    </Container>
  );
};