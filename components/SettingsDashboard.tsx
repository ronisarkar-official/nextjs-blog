'use client';

import React, { useState } from 'react';
import SettingsSidebar from '@/components/SettingsSidebar';
import SettingsForm from '@/components/SettingsForm';
import { Toaster } from 'react-hot-toast';

interface User {
	_id: string;
	id: number;
	name: string;
	username: string;
	email: string;
	image?: string;
	bio?: string;
}

interface SettingsDashboardProps {
	user: User;
}

const SettingsDashboard: React.FC<SettingsDashboardProps> = ({ user }) => {
	const [activeSection, setActiveSection] = useState('profile');
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	return (
		<>
			<Toaster position="top-right" />
			<div className="min-h-screen bg-gray-50 dark:bg-gray-900">
				<div className="flex">
					{/* Sidebar */}
					<SettingsSidebar
						activeSection={activeSection}
						onSectionChange={setActiveSection}
						isMobileMenuOpen={isMobileMenuOpen}
						setIsMobileMenuOpen={setIsMobileMenuOpen}
					/>

					{/* Main Content */}
					<main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
						<div className="max-w-5xl mx-auto">
							<div>
								<div className="mb-8">
									<h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
										Profile Settings
									</h1>
									<p className="text-gray-600 dark:text-gray-400 mt-2">
										Update your profile information and preferences
									</p>
								</div>
								<SettingsForm user={user} />
							</div>
						</div>
					</main>
				</div>
			</div>
		</>
	);
};

export default SettingsDashboard;
