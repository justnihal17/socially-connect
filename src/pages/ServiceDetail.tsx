import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ServiceIntelligenceLayout } from '../components/services/ServiceIntelligenceLayout';
import { servicesData } from '../components/services/ServiceData';

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();

  // If service doesn't exist, navigate away
  const isValidService = servicesData.some(s => s.id === serviceId);

  if (!isValidService) {
    return <Navigate to="/services" replace />;
  }

  return <ServiceIntelligenceLayout />;
}
