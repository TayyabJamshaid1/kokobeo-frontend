import React, { useState, useEffect, ReactNode, isValidElement, Children, ReactElement } from "react";

interface TabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}

const Tabs: React.FC<TabsProps> = ({ defaultValue, value, onValueChange, children }) => {
  const getDefaultValue = () => {
    if (defaultValue) return defaultValue;
    if (value) return value;
    
    const childrenArray = Children.toArray(children);
    const firstChild = childrenArray[0];
    
    if (isValidElement(firstChild) && "value" in firstChild.props) {
      return firstChild.props.value as string;
    }
    
    return "";
  };

  const [activeTab, setActiveTab] = useState<string>(getDefaultValue());

  useEffect(() => {
    if (value !== undefined) {
      setActiveTab(value);
    }
  }, [value]);

  const handleTabChange = (newValue: string) => {
    setActiveTab(newValue);
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  return (
    <div className="w-full">
      {Children.map(children, child => {
        if (isValidElement(child)) {
          return React.cloneElement(child as ReactElement<any>, {
            activeTab,
            onTabChange: handleTabChange,
          });
        }
        return child;
      })}
    </div>
  );
};

interface TabsListProps {
  children: ReactNode;
  className?: string;
}

const TabsList: React.FC<TabsListProps> = ({ children, className = "" }) => {
  return (
    <div
      className={`inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground ${className}`}
    >
      {children}
    </div>
  );
};

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
  activeTab?: string;
  onTabChange?: (value: string) => void;
  className?: string;
}

const TabsTrigger: React.FC<TabsTriggerProps> = ({ 
  value, 
  children, 
  activeTab, 
  onTabChange, 
  className = "" 
}) => {
  const isActive = activeTab === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm ${isActive ? "bg-background text-foreground shadow-sm" : ""} ${className}`}
      onClick={() => onTabChange?.(value)}
    >
      {children}
    </button>
  );
};

interface TabsContentProps {
  value: string;
  children: ReactNode;
  activeTab?: string;
  className?: string;
}

const TabsContent: React.FC<TabsContentProps> = ({ 
  value, 
  children, 
  activeTab, 
  className = "" 
}) => {
  const isActive = activeTab === value;

  if (!isActive) return null;

  return (
    <div
      role="tabpanel"
      className={`mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className}`}
    >
      {children}
    </div>
  );
};

export { Tabs, TabsList, TabsTrigger, TabsContent };