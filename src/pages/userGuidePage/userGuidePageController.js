import React, { useState, useEffect } from 'react';
import UserGuidePageView from './userGuidePageView';
import { fetchUserGuideData } from './parseUserGuideMarkdown';

const UserGuidePageController = () => {
  const [guide, setGuide] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      try {
        const data = await fetchUserGuideData();
        if (!cancelled) {
          setGuide(data);
        }
      } catch (fetchError) {
        if (!cancelled) {
          setGuide(fetchError ? { pageTitle: '', sections: [] } : null);
        }
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (guide && guide.sections && guide.sections.length > 0) {
    return <UserGuidePageView pageTitle={guide.pageTitle} sections={guide.sections} />;
  }
  return <div />;
};

export default UserGuidePageController;
