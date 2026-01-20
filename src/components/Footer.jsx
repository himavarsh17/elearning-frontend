const Footer = () => {
  return (
    <footer className="mt-auto bg-gray-100 dark:bg-gray-900 border-t dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-4 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} MHA E-Learning Platform. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
