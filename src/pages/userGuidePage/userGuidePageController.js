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
          setGuide(fetchError ? { pageTitle: '', sections: [], topics: [] } : null);
        }
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (guide && guide.sections && guide.sections.length > 0) {
    return (
      <UserGuidePageView
        pageTitle={guide.pageTitle}
        sections={guide.sections}
        topics={guide.topics}
        updatedDate={guide.updatedDate}
      />
    );
  }
  return guide ? (
    <div role="alert">
      The User Guide could not be loaded.{' '}
      <a href="/user-guide-pdf">View the PDF version</a>.
    </div>
  ) : <div />;
};

export default UserGuidePageController;
