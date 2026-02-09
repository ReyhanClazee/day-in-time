
        const icons = {
            home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
            plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
            trendingUp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
            trendingDown: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline><polyline points="17 18 23 18 23 12"></polyline></svg>',
            arrowUpRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>',
            arrowDownRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="7" x2="17" y2="17"></line><polyline points="17 7 17 17 7 17"></polyline></svg>',
            creditCard: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>',
            fileText: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
            pieChart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>',
            download: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
            settings: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M12 1v6m0 6v6m5.657-13.657l-4.243 4.243m-2.828 2.828l-4.243 4.243m16.97 1.313l-6-0m-6 0l-6 0m13.657-10.142l-4.243 4.243m-2.828 2.828l-4.243 4.243"></path></svg>',
            trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>',
            bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>',
            user: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
            calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
        };

        let currentPage = 'dashboard';
        let filterType = 'all';
        
        let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        
        let categories = {
            expense: ['Makanan', 'Transport', 'Belanja', 'Tagihan', 'Hiburan', 'Kesehatan', 'Lainnya'],
            income: ['Gaji', 'Bonus', 'Investasi', 'Bisnis', 'Lainnya'],
            debt: ['Pinjaman Bank', 'Kartu Kredit', 'Pinjaman Pribadi', 'Lainnya'],
            receivable: ['Pinjaman ke Teman', 'Pinjaman ke Keluarga', 'Lainnya']
        };

        let settings = JSON.parse(localStorage.getItem('settings')) || {
            currency: 'Rp',
            reminderHutang: true,
            limitHarian: false,
            dailyLimit: 100000,
            darkMode: true,
            animations: true
        };

        // Apply dark/light mode on load
        document.body.className = settings.darkMode ? 'dark-mode' : 'light-mode';

        // Check reminders on load
        if (settings.reminderHutang) {
            checkDebtReminders();
        }

        function deleteTransaction(id) {
            // Konversi id ke number untuk memastikan perbandingan bekerja
            id = Number(id);
            
            // Dialog konfirmasi
            if (!confirm('Hapus transaksi ini?')) {
                return; // User klik Cancel/Batal
            }
            
            // Hapus transaksi
            transactions = transactions.filter(t => t.id !== id);
            
            // Simpan dan refresh
            saveData();
            renderPage();
            showNotification('✅ Transaksi berhasil dihapus!', 'success');
        }

        function markAsPaid(id) {
            // Konversi id ke number
            id = Number(id);
            
            // Cari transaksi
            const transaction = transactions.find(t => t.id === id);
            if (transaction) {
                transaction.isPaid = true;
                saveData();
                renderPage();
                const typeText = transaction.type === 'debt' ? 'Hutang' : 'Piutang';
                showNotification(`✅ ${typeText} ditandai sebagai lunas!`, 'success');
            }
        }

        function saveData() {
            localStorage.setItem('transactions', JSON.stringify(transactions));
            localStorage.setItem('settings', JSON.stringify(settings));
        }

        function formatCurrency(amount) {
            return settings.currency + ' ' + Math.round(amount).toLocaleString('id-ID');
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID', { 
                day: 'numeric', 
                month: 'short',
                year: 'numeric'
            });
        }

        function getDaysUntilDue(dueDate) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const due = new Date(dueDate);
            due.setHours(0, 0, 0, 0);
            const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
            return diff;
        }

        function getDueBadge(dueDate) {
            const days = getDaysUntilDue(dueDate);
            if (days < 0) {
                return `<span class="badge-urgent">Lewat ${Math.abs(days)} hari</span>`;
            } else if (days === 0) {
                return `<span class="badge-urgent">Jatuh tempo hari ini!</span>`;
            } else if (days <= 3) {
                return `<span class="badge-urgent">${days} hari lagi</span>`;
            } else if (days <= 7) {
                return `<span class="badge-warning">${days} hari lagi</span>`;
            } else {
                return `<span class="badge-ok">${days} hari lagi</span>`;
            }
        }

        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.style.backgroundColor = type === 'error' ? '#EF4444' : type === 'success' ? '#10B981' : '#2563EB';
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        function checkDebtReminders() {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            const upcomingDebts = transactions.filter(t => {
                if ((t.type === 'debt' || t.type === 'receivable') && t.dueDate && !t.isPaid) {
                    const days = getDaysUntilDue(t.dueDate);
                    return days >= 0 && days <= 3;
                }
                return false;
            });

            if (upcomingDebts.length > 0) {
                upcomingDebts.forEach(debt => {
                    const days = getDaysUntilDue(debt.dueDate);
                    const typeText = debt.type === 'debt' ? 'Hutang ke' : 'Piutang dari';
                    const message = `${typeText} ${debt.personName}: ${formatCurrency(debt.amount)} - ${days === 0 ? 'Jatuh tempo hari ini!' : days + ' hari lagi'}`;
                    showNotification(message, 'info');
                });
            }
        }

        function openModal() {
            document.getElementById('transactionModal').classList.remove('hide');
            updateCategoryOptions();
            updateDebtFields();
        }

        function closeModal() {
            document.getElementById('transactionModal').classList.add('hide');
            document.getElementById('transactionForm').reset();
        }

        function updateCategoryOptions() {
            const type = document.getElementById('formType').value;
            const categorySelect = document.getElementById('formCategory');
            categorySelect.innerHTML = categories[type].map(cat => 
                `<option value="${cat}">${cat}</option>`
            ).join('');
            updateDebtFields();
        }

        function updateDebtFields() {
            const type = document.getElementById('formType').value;
            const debtFields = document.getElementById('debtFields');
            
            if (type === 'debt' || type === 'receivable') {
                debtFields.classList.remove('hide');
                document.getElementById('formPersonName').required = true;
                document.getElementById('formDueDate').required = true;
            } else {
                debtFields.classList.add('hide');
                document.getElementById('formPersonName').required = false;
                document.getElementById('formDueDate').required = false;
            }
        }

        function handleSubmit(event) {
            event.preventDefault();
            console.log('Form submitted!');
            
            const type = document.getElementById('formType').value;
            const amount = parseFloat(document.getElementById('formAmount').value);
            const category = document.getElementById('formCategory').value;
            const description = document.getElementById('formDescription').value;
            
            console.log('Form data:', { type, amount, category, description });
            
            if (!amount || amount <= 0) {
                showNotification('Jumlah harus lebih dari 0!', 'error');
                return false;
            }
            
            const transaction = {
                id: Date.now(),
                type: type,
                amount: amount,
                category: category,
                description: description,
                date: new Date().toISOString().split('T')[0]
            };
            
            // Add debt/receivable specific fields
            if (type === 'debt' || type === 'receivable') {
                transaction.personName = document.getElementById('formPersonName').value;
                transaction.dueDate = document.getElementById('formDueDate').value;
                
                if (!transaction.personName) {
                    showNotification('Nama harus diisi!', 'error');
                    return false;
                }
            }
            
            console.log('Saving transaction:', transaction);
            transactions.unshift(transaction);
            saveData();
            closeModal();
            renderPage();
            
            showNotification('Transaksi berhasil ditambahkan!', 'success');
            
            // Check daily limit for expenses
            if (settings.limitHarian && type === 'expense') {
                const today = new Date().toISOString().split('T')[0];
                const todayExpenses = transactions
                    .filter(t => t.type === 'expense' && t.date === today)
                    .reduce((sum, t) => sum + t.amount, 0);
                
                if (todayExpenses > settings.dailyLimit) {
                    showNotification(`Peringatan! Pengeluaran hari ini (${formatCurrency(todayExpenses)}) melebihi limit harian (${formatCurrency(settings.dailyLimit)})`, 'error');
                }
            }
            
            return false;
        }

        function getStats() {
            // Income: pemasukan biasa + piutang yang sudah lunas
            const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
            const paidReceivables = transactions.filter(t => t.type === 'receivable' && t.isPaid).reduce((sum, t) => sum + t.amount, 0);
            
            // Expense: pengeluaran biasa + hutang yang sudah lunas
            const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
            const paidDebts = transactions.filter(t => t.type === 'debt' && t.isPaid).reduce((sum, t) => sum + t.amount, 0);
            
            // Debt & Receivable: hanya yang belum lunas
            const debt = transactions.filter(t => t.type === 'debt' && !t.isPaid).reduce((sum, t) => sum + t.amount, 0);
            const receivable = transactions.filter(t => t.type === 'receivable' && !t.isPaid).reduce((sum, t) => sum + t.amount, 0);
            
            // Balance: (pemasukan + piutang lunas) - (pengeluaran + hutang lunas)
            const balance = (income + paidReceivables) - (expense + paidDebts);
            
            return { 
                income: income + paidReceivables, 
                expense: expense + paidDebts, 
                debt, 
                receivable, 
                balance 
            };

        }

        function getCategoryStats(type) {
            const filtered = transactions.filter(t => t.type === type);
            const stats = {};
            
            filtered.forEach(t => {
                if (!stats[t.category]) {
                    stats[t.category] = 0;
                }
                stats[t.category] += t.amount;
            });
            
            return stats;
        }

        function getMonthlyTrend() {
            const monthlyData = {};
            const now = new Date();
            
            for (let i = 5; i >= 0; i--) {
                const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                monthlyData[key] = { income: 0, expense: 0 };
            }
            
            transactions.forEach(t => {
                const date = new Date(t.date);
                const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                
                if (monthlyData[key]) {
                    if (t.type === 'income') {
                        monthlyData[key].income += t.amount;
                    } else if (t.type === 'expense') {
                        monthlyData[key].expense += t.amount;
                    } else if (t.type === 'receivable' && t.isPaid) {
                        // Piutang yang sudah lunas masuk ke income
                        monthlyData[key].income += t.amount;
                    } else if (t.type === 'debt' && t.isPaid) {
                        // Hutang yang sudah lunas masuk ke expense
                        monthlyData[key].expense += t.amount;
                    }
                }
            });
            
            return monthlyData;
        }

        function getDailySpending() {
            const now = new Date();
            const last7Days = {};
            
            for (let i = 6; i >= 0; i--) {
                const date = new Date(now);
                date.setDate(date.getDate() - i);
                const key = date.toISOString().split('T')[0];
                last7Days[key] = 0;
            }
            
            transactions.filter(t => t.type === 'expense').forEach(t => {
                const key = t.date.split('T')[0];
                if (last7Days[key] !== undefined) {
                    last7Days[key] += t.amount;
                }
            });
            
            return last7Days;
        }

        function toggleDarkMode() {
            settings.darkMode = !settings.darkMode;
            document.body.className = settings.darkMode ? 'dark-mode' : 'light-mode';
            saveData();
            renderPage();
            showNotification(`Mode ${settings.darkMode ? 'Gelap' : 'Terang'} aktif`, 'success');
        }

        function toggleReminderHutang() {
            settings.reminderHutang = !settings.reminderHutang;
            saveData();
            renderPage();
            
            if (settings.reminderHutang) {
                checkDebtReminders();
                showNotification('Reminder hutang diaktifkan', 'success');
            } else {
                showNotification('Reminder hutang dinonaktifkan', 'info');
            }
        }

        function toggleLimitHarian() {
            settings.limitHarian = !settings.limitHarian;
            saveData();
            renderPage();
            showNotification(`Limit harian ${settings.limitHarian ? 'diaktifkan' : 'dinonaktifkan'}`, 'success');
        }

        function toggleAnimations() {
            settings.animations = !settings.animations;
            saveData();
            renderPage();
            showNotification(`Animasi ${settings.animations ? 'diaktifkan' : 'dinonaktifkan'}`, 'success');
        }

        function handleExport() {
            if (transactions.length === 0) {
                showNotification('Tidak ada data untuk di-export', 'error');
                return;
            }

            try {
                const wb = XLSX.utils.book_new();
                const stats = getStats();
                
                // Prepare data arrays
                const data = [];
                
                // ROW 1 - Main Headers (Blue background)
                data[0] = [
                    'PEMASUKAN', '', '',           // A1-C1 (merged)
                    'PENGELUARAN', '', '',         // D1-F1 (merged)
                    'HUTANG', '', '',              // G1-I1 (merged)
                    'PIUTANG', '', '',             // J1-L1 (merged)
                    'Total Pemasukan',     // M1
                    'Total Pengeluaran',   // N1
                    'Total Hutang',        // O1
                    'Total Piutang',       // P1
                    'Sisa Uang'            // Q1
                ];
                
                // ROW 2 - Column Headers for each category
                data[1] = [
                    // Pemasukan (A-C)
                    'Tanggal & Waktu', 'Nominal', 'Kategori',
                    // Pengeluaran (D-F)
                    'Tanggal & Waktu', 'Nominal', 'Kategori',
                    // Hutang (G-I)
                    'Tanggal & Waktu', 'Nominal', 'Kategori',
                    // Piutang (J-L)
                    'Tanggal & Waktu', 'Nominal', 'Kategori',
                    // Summary values (M-Q)
                    stats.income,    // M2
                    stats.expense,   // N2
                    stats.debt,      // O2
                    stats.receivable,// P2
                    stats.balance    // Q2
                ];
                
                // Get transactions by type
                const incomeTransactions = transactions.filter(t => t.type === 'income');
                const expenseTransactions = transactions.filter(t => t.type === 'expense');
                const debtTransactions = transactions.filter(t => t.type === 'debt');
                const receivableTransactions = transactions.filter(t => t.type === 'receivable');
                
                // Helper function to format transaction data
                const formatTransactionRow = (t) => {
                    const date = new Date(t.date);
                    // Format: "8 Februari 2026, 14:30"
                    const tanggal = date.getDate();
                    const bulan = date.toLocaleString('id-ID', { month: 'long' });
                    const tahun = date.getFullYear();
                    const jam = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
                    const tanggalLengkap = `${tanggal} ${bulan} ${tahun}, ${jam}`;
                    const nominal = t.amount;
                    const kategori = t.category;
                    
                    return [tanggalLengkap, nominal, kategori];
                };
                
                // Add transaction data rows (starting from row 3)
                const maxRows = Math.max(
                    incomeTransactions.length,
                    expenseTransactions.length,
                    debtTransactions.length,
                    receivableTransactions.length
                );
                
                for (let i = 0; i < maxRows; i++) {
                    const row = [];
                    
                    // Income data (A-C)
                    if (incomeTransactions[i]) {
                        row.push(...formatTransactionRow(incomeTransactions[i]));
                    } else {
                        row.push('', '', '');
                    }
                    
                    // Expense data (D-F)
                    if (expenseTransactions[i]) {
                        row.push(...formatTransactionRow(expenseTransactions[i]));
                    } else {
                        row.push('', '', '');
                    }
                    
                    // Debt data (G-I)
                    if (debtTransactions[i]) {
                        row.push(...formatTransactionRow(debtTransactions[i]));
                    } else {
                        row.push('', '', '');
                    }
                    
                    // Receivable data (J-L)
                    if (receivableTransactions[i]) {
                        row.push(...formatTransactionRow(receivableTransactions[i]));
                    } else {
                        row.push('', '', '');
                    }
                    
                    // Empty cells for summary area (M-Q)
                    row.push('', '', '', '', '');
                    
                    data.push(row);
                }
                
                // Add empty rows until row 7
                while (data.length < 6) {
                    const emptyRow = [];
                    for (let i = 0; i < 17; i++) emptyRow.push('');
                    data.push(emptyRow);
                }
                
                // ROW 7 - Category reference table header
                const row7 = [];
                for (let i = 0; i < 12; i++) row7.push('');
                row7.push('Jenis-jenis Kategori', '', '', '', '');
                data.push(row7);
                
                // ROW 8 - Category column headers
                const row8 = [];
                for (let i = 0; i < 12; i++) row8.push('');
                row8.push('Pemasukan', 'Pengeluaran', 'Hutang', 'Piutang', 'Lainnya');
                data.push(row8);
                
                // ROW 9-11 - Category data
                const categoryData = [
                    ['Uang Jalan', 'Makanan', 'Teman', 'Investasi', 'Transfer'],
                    ['Gaji', 'Transportasi', 'Saudara', 'Pinjaman', 'Belanja'],
                    ['Bonus', 'Hiburan', 'Keluarga', 'Lainnya', 'Tagihan']
                ];
                
                categoryData.forEach((catRow) => {
                    const row = [];
                    for (let i = 0; i < 12; i++) row.push('');
                    row.push(...catRow);
                    data.push(row);
                });
                
                // Create worksheet
                const ws = XLSX.utils.aoa_to_sheet(data);
                
                // Merge cells for main headers
                if (!ws['!merges']) ws['!merges'] = [];
                ws['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 2 } });   // PEMASUKAN (A1:C1)
                ws['!merges'].push({ s: { r: 0, c: 3 }, e: { r: 0, c: 5 } });   // PENGELUARAN (D1:F1)
                ws['!merges'].push({ s: { r: 0, c: 6 }, e: { r: 0, c: 8 } });   // HUTANG (G1:I1)
                ws['!merges'].push({ s: { r: 0, c: 9 }, e: { r: 0, c: 11 } });  // PIUTANG (J1:L1)
                ws['!merges'].push({ s: { r: 6, c: 12 }, e: { r: 6, c: 16 } }); // Jenis-jenis Kategori (M7:Q7)
                
                // Set column widths
                ws['!cols'] = [
                    // Pemasukan (A-C)
                    { wch: 22 }, // Tanggal (lengkap dengan jam)
                    { wch: 12 }, // Nominal
                    { wch: 18 }, // Kategori
                    // Pengeluaran (D-F)
                    { wch: 22 },
                    { wch: 12 },
                    { wch: 18 },
                    // Hutang (G-I)
                    { wch: 22 },
                    { wch: 12 },
                    { wch: 18 },
                    // Piutang (J-L)
                    { wch: 22 },
                    { wch: 12 },
                    { wch: 18 },
                    // Summary (M-Q)
                    { wch: 16 },
                    { wch: 16 },
                    { wch: 16 },
                    { wch: 16 },
                    { wch: 16 }
                ];
                
                XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
                
                // Download
                const fileName = `Finance_Tracker_${new Date().toISOString().split('T')[0]}.xlsx`;
                XLSX.writeFile(wb, fileName);
                
                showNotification('✅ Export berhasil! File Excel dengan format lengkap telah diunduh', 'success');
            } catch (error) {
                console.error('Export error:', error);
                showNotification('❌ Gagal export data: ' + error.message, 'error');
            }
        }

        function handleBackup() {
            const backup = {
                transactions,
                settings,
                categories,
                timestamp: new Date().toISOString()
            };
            
            const dataStr = JSON.stringify(backup, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `finance-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            URL.revokeObjectURL(url);
            
            showNotification('Backup berhasil diunduh!', 'success');
        }

        function handleRestore() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (!file) return;
                
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const backup = JSON.parse(event.target.result);
                        
                        console.log('Backup data loaded:', backup);
                        
                        // Validasi struktur data
                        if (!backup.transactions) {
                            throw new Error('File backup tidak memiliki data transaksi!');
                        }
                        
                        if (!Array.isArray(backup.transactions)) {
                            throw new Error('Format data transaksi tidak valid!');
                        }
                        
                        // Konfirmasi restore
                        const confirmMsg = `Restore data dari backup?\n\n` +
                            `📊 Jumlah transaksi: ${backup.transactions.length}\n` +
                            `📅 Tanggal backup: ${backup.timestamp ? new Date(backup.timestamp).toLocaleString('id-ID') : 'Tidak diketahui'}\n\n` +
                            `⚠️ PERHATIAN: Data saat ini (${transactions.length} transaksi) akan ditimpa!\n\n` +
                            `Lanjutkan?`;
                        
                        if (confirm(confirmMsg)) {
                            console.log('User confirmed restore');
                            
                            // Backup data lama (jaga-jaga)
                            const oldTransactions = [...transactions];
                            const oldSettings = {...settings};
                            
                            try {
                                // Restore data
                                transactions = backup.transactions;
                                console.log('Transactions restored:', transactions.length);
                                
                                // Restore settings jika ada
                                if (backup.settings) {
                                    settings = {...settings, ...backup.settings};
                                    console.log('Settings restored:', settings);
                                }
                                
                                // Restore categories jika ada
                                if (backup.categories) {
                                    categories = {...categories, ...backup.categories};
                                    console.log('Categories restored');
                                }
                                
                                // Save to localStorage
                                saveData();
                                console.log('Data saved to localStorage');
                                
                                // Update dark mode sesuai settings yang di-restore
                                if (settings.darkMode) {
                                    document.body.classList.add('dark-mode');
                                    document.body.classList.remove('light-mode');
                                } else {
                                    document.body.classList.add('light-mode');
                                    document.body.classList.remove('dark-mode');
                                }
                                
                                // Render page
                                renderPage();
                                renderDock();
                                console.log('Page rendered');
                                
                                showNotification(`✅ Berhasil restore ${transactions.length} transaksi!`, 'success');
                            } catch (restoreError) {
                                // Rollback jika ada error
                                console.error('Error during restore, rolling back:', restoreError);
                                transactions = oldTransactions;
                                settings = oldSettings;
                                saveData();
                                renderPage();
                                throw restoreError;
                            }
                        } else {
                            console.log('User cancelled restore');
                        }
                    } catch (error) {
                        console.error('Restore error:', error);
                        showNotification('❌ Gagal restore: ' + error.message, 'error');
                    }
                };
                reader.readAsText(file);
            };
            
            input.click();
        }

        // Render functions
        function renderDashboard() {
            const stats = getStats();
            const balanceChange = stats.income - stats.expense;
            const changePercent = stats.income > 0 ? ((balanceChange / stats.income) * 100).toFixed(1) : 0;
            
            // Get upcoming debts/receivables (only unpaid ones)
            const upcomingItems = transactions
                .filter(t => (t.type === 'debt' || t.type === 'receivable') && t.dueDate && !t.isPaid)
                .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                .slice(0, 3);
            
            return `
                <div class="space-y-4">
                    <div class="flex justify-between items-center">
                        <h1 class="text-2xl font-bold text-primary">Dashboard</h1>
                        <button onclick="openModal()" class="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center transition-colors text-white hover:bg-blue-700">
                            ${icons.plus}
                        </button>
                    </div>
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <p class="text-sm text-secondary mb-1">Saldo Saat Ini</p>
                        <h2 class="text-2xl font-bold ${stats.balance >= 0 ? 'text-green-400' : 'text-red-400'}">${formatCurrency(stats.balance)}</h2>
                        <div class="flex items-center gap-1 mt-2">
                            <span class="${balanceChange >= 0 ? 'text-green-400' : 'text-red-400'} text-sm flex items-center gap-1">
                                ${balanceChange >= 0 ? icons.trendingUp : icons.trendingDown}
                                ${changePercent}% dari pemasukan
                            </span>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-primary border border-primary rounded-xl p-4">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                                    ${icons.arrowUpRight}
                                </div>
                                <div class="flex-1">
                                    <p class="text-xs text-secondary">Pemasukan</p>
                                    <p class="text-base font-semibold text-primary">${formatCurrency(stats.income)}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-primary border border-primary rounded-xl p-4">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                                    ${icons.arrowDownRight}
                                </div>
                                <div class="flex-1">
                                    <p class="text-xs text-secondary">Pengeluaran</p>
                                    <p class="text-base font-semibold text-primary">${formatCurrency(stats.expense)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-primary border border-primary rounded-xl p-4">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                                    ${icons.creditCard}
                                </div>
                                <div class="flex-1">
                                    <p class="text-xs text-secondary">Hutang</p>
                                    <p class="text-xs text-secondary" style="font-size: 0.65rem; margin-top: 2px;">Belum Terkonfirmasi</p>
                                    <p class="text-base font-semibold text-primary">${formatCurrency(stats.debt)}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-primary border border-primary rounded-xl p-4">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                                    ${icons.creditCard}
                                </div>
                                <div class="flex-1">
                                    <p class="text-xs text-secondary">Piutang</p>
                                    <p class="text-xs text-secondary" style="font-size: 0.65rem; margin-top: 2px;">Belum Terkonfirmasi</p>
                                    <p class="text-base font-semibold text-primary">${formatCurrency(stats.receivable)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    ${upcomingItems.length > 0 ? `
                        <div class="bg-primary border border-primary rounded-xl p-5">
                            <div class="flex items-center gap-2 mb-3">
                                <div class="text-yellow-500">${icons.bell}</div>
                                <h3 class="text-base font-semibold text-primary">Jatuh Tempo Terdekat</h3>
                            </div>
                            <div class="space-y-2">
                                ${upcomingItems.map(item => `
                                    <div class="flex justify-between items-center py-2 border-t border-primary">
                                        <div>
                                            <div class="flex items-center gap-2">
                                                <span class="icon-color">${icons.user}</span>
                                                <p class="text-sm font-medium text-primary">${item.personName}</p>
                                            </div>
                                            <p class="text-xs text-secondary mt-1">${item.type === 'debt' ? 'Hutang' : 'Piutang'} - ${formatCurrency(item.amount)}</p>
                                        </div>
                                        <div class="text-right">
                                            <div class="flex items-center gap-1 mb-1">
                                                <span class="icon-color">${icons.calendar}</span>
                                                <p class="text-xs text-secondary">${formatDate(item.dueDate)}</p>
                                            </div>
                                            ${getDueBadge(item.dueDate)}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <h3 class="text-base font-semibold mb-3 text-primary">Transaksi Terakhir</h3>
                        <div class="space-y-2">
                            ${transactions.slice(0, 5).map(t => {
                                const typeMap = {
                                    'income': { color: 'text-green-400', bg: 'bg-green-500/10', icon: icons.arrowUpRight, label: 'Pemasukan' },
                                    'expense': { color: 'text-red-400', bg: 'bg-red-500/10', icon: icons.arrowDownRight, label: 'Pengeluaran' },
                                    'debt': { color: 'text-red-400', bg: 'bg-red-500/10', icon: icons.creditCard, label: 'Hutang' },
                                    'receivable': { color: 'text-green-400', bg: 'bg-green-500/10', icon: icons.creditCard, label: 'Piutang' }
                                };
                                const info = typeMap[t.type];
                                return `
                                    <div class="flex justify-between items-center py-2 border-t border-primary">
                                        <div class="flex items-center gap-3">
                                            <div class="w-10 h-10 rounded-full ${info.bg} flex items-center justify-center ${info.color}">
                                                ${info.icon}
                                            </div>
                                            <div>
                                                <p class="text-sm font-medium text-primary">${t.category}</p>
                                                <p class="text-xs text-secondary">${t.personName ? t.personName + ' - ' : ''}${t.description || '-'}</p>
                                            </div>
                                        </div>
                                        <div class="text-right">
                                            <p class="text-sm font-semibold ${info.color}">${t.type === 'income' || t.type === 'receivable' ? '+' : '-'}${formatCurrency(t.amount)}</p>
                                            <p class="text-xs text-secondary">${formatDate(t.date)}</p>
                                        </div>
                                    </div>
                                `;
                            }).join('') || '<p class="text-sm text-secondary text-center py-4">Belum ada transaksi</p>'}
                        </div>
                    </div>
                </div>
            `;
        }

        function renderTransactions() {
            const filtered = filterType === 'all' ? transactions : transactions.filter(t => t.type === filterType);
            
            return `
                <div class="space-y-4">
                    <div class="flex justify-between items-center">
                        <h1 class="text-2xl font-bold text-primary">Transaksi</h1>
                        <button onclick="openModal()" class="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700">
                            ${icons.plus}
                        </button>
                    </div>
                    
                    <div class="flex gap-1.5 overflow-x-auto pb-2" style="scrollbar-width: none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch;">
                        <button onclick='setFilter("all")' class="filter-chip ${filterType === 'all' ? 'active' : ''}">Semua</button>
                        <button onclick='setFilter("income")' class="filter-chip ${filterType === 'income' ? 'active' : ''}">Pemasukan</button>
                        <button onclick='setFilter("expense")' class="filter-chip ${filterType === 'expense' ? 'active' : ''}">Pengeluaran</button>
                        <button onclick='setFilter("debt")' class="filter-chip ${filterType === 'debt' ? 'active' : ''}">Hutang</button>
                        <button onclick='setFilter("receivable")' class="filter-chip ${filterType === 'receivable' ? 'active' : ''}">Piutang</button>
                    </div>
                    <style>
                        div::-webkit-scrollbar { display: none; }
                    </style>
                    
                    <div class="space-y-2">
                        ${filtered.map(t => {
                            const typeMap = {
                                'income': { color: 'text-green-400', bg: 'bg-green-500/10', icon: icons.arrowUpRight, label: 'Pemasukan' },
                                'expense': { color: 'text-red-400', bg: 'bg-red-500/10', icon: icons.arrowDownRight, label: 'Pengeluaran' },
                                'debt': { color: 'text-red-400', bg: 'bg-red-500/10', icon: icons.creditCard, label: 'Hutang' },
                                'receivable': { color: 'text-green-400', bg: 'bg-green-500/10', icon: icons.creditCard, label: 'Piutang' }
                            };
                            const info = typeMap[t.type];
                            const isDebtOrReceivable = t.type === 'debt' || t.type === 'receivable';
                            const displayCategory = isDebtOrReceivable ? info.label : t.category;
                            
                            return `
                                <div class="bg-primary border border-primary rounded-xl p-4 ${isDebtOrReceivable && t.isPaid ? 'opacity-60' : ''}">
                                    ${isDebtOrReceivable && t.isPaid ? `
                                        <div class="flex items-center gap-1 mb-2">
                                            <div class="px-2 py-1 rounded-full text-xs font-semibold" style="background-color: rgba(16, 185, 129, 0.1); color: #10B981;">
                                                ✓ Lunas
                                            </div>
                                        </div>
                                    ` : ''}
                                    <div class="flex justify-between items-start">
                                        <div class="flex items-center gap-3 flex-1">
                                            <div class="w-11 h-11 rounded-full ${info.bg} flex items-center justify-center ${info.color}">
                                                ${info.icon}
                                            </div>
                                            <div class="flex-1">
                                                <p class="text-sm font-semibold text-primary mb-1">${displayCategory}</p>
                                                ${!isDebtOrReceivable && t.description ? `
                                                    <p class="text-sm text-secondary">${t.description}</p>
                                                ` : ''}
                                                <div class="flex items-center gap-3 mt-2">
                                                    <p class="text-xs text-secondary">${formatDate(t.date)}</p>
                                                    ${t.dueDate ? `
                                                        <div class="flex items-center gap-1">
                                                            <span class="icon-color">${icons.calendar}</span>
                                                            <span class="text-xs text-secondary">${formatDate(t.dueDate)}</span>
                                                        </div>
                                                        ${!t.isPaid ? getDueBadge(t.dueDate) : ''}
                                                    ` : ''}
                                                </div>
                                            </div>
                                        </div>
                                        <div class="flex flex-col items-end gap-1">
                                            ${isDebtOrReceivable && t.personName ? `
                                                <div class="flex items-center gap-1 mb-1">
                                                    <span class="icon-color">${icons.user}</span>
                                                    <p class="text-xs text-secondary">${t.personName}</p>
                                                </div>
                                            ` : ''}
                                            ${isDebtOrReceivable && t.description ? `
                                                <p class="text-xs text-secondary mb-1">${t.description}</p>
                                            ` : ''}
                                            <div class="flex items-center gap-2">
                                                <p class="text-lg font-bold ${info.color}">${t.type === 'income' || t.type === 'receivable' ? '+' : '-'}${formatCurrency(t.amount)}</p>
                                                ${isDebtOrReceivable && !t.isPaid ? `
                                                    <button onclick="markAsPaid(${t.id})" style="width: 2rem; height: 2rem; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; background-color: rgba(16, 185, 129, 0.1); border: none; cursor: pointer; transition: all 0.2s;">
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                    </button>
                                                ` : ''}
                                                <button onclick="deleteTransaction(${t.id})" style="width: 2rem; height: 2rem; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; background-color: rgba(239, 68, 68, 0.1); border: none; cursor: pointer; transition: all 0.2s;">
                                                    <span style="color: #EF4444; pointer-events: none;">${icons.trash}</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }).join('') || '<div class="text-center py-8"><p class="text-secondary">Belum ada transaksi</p></div>'}
                    </div>
                </div>
            `;
        }

        function renderCharts() {
            const expenseStats = getCategoryStats('expense');
            const incomeStats = getCategoryStats('income');
            const monthlyTrend = getMonthlyTrend();
            const dailySpending = getDailySpending();
            
            // Hitung total expense (termasuk hutang yang sudah lunas)
            const totalExpense = Object.values(expenseStats).reduce((a, b) => a + b, 0);
            const paidDebts = transactions.filter(t => t.type === 'debt' && t.isPaid).reduce((sum, t) => sum + t.amount, 0);
            const totalExpenseWithDebts = totalExpense + paidDebts;
            
            // Hitung total income (termasuk piutang yang sudah lunas)
            const totalIncome = Object.values(incomeStats).reduce((a, b) => a + b, 0);
            const paidReceivables = transactions.filter(t => t.type === 'receivable' && t.isPaid).reduce((sum, t) => sum + t.amount, 0);
            const totalIncomeWithReceivables = totalIncome + paidReceivables;
            
            const monthKeys = Object.keys(monthlyTrend);
            const lastMonth = monthKeys.length > 0 ? monthlyTrend[monthKeys[monthKeys.length - 1]] : {expense: 0};
            const prevMonth = monthKeys.length > 1 ? monthlyTrend[monthKeys[monthKeys.length - 2]] : {expense: 0};
            const expenseTrend = prevMonth && prevMonth.expense > 0 
                ? (((lastMonth.expense - prevMonth.expense) / prevMonth.expense) * 100).toFixed(1)
                : 0;
            
            return `
                <div class="space-y-4">
                    <h1 class="text-2xl font-bold text-primary">Analisis Grafik</h1>
                    
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-primary border border-primary rounded-xl p-4">
                            <p class="text-xs text-secondary mb-1">Total Pengeluaran</p>
                            <p class="text-xl font-bold text-primary">${formatCurrency(totalExpenseWithDebts)}</p>
                            <div class="flex items-center gap-1 mt-1">
                                <span class="${expenseTrend >= 0 ? 'text-red-400' : 'text-green-400'} text-xs flex items-center">
                                    ${expenseTrend >= 0 ? icons.trendingUp : icons.trendingDown}
                                    ${Math.abs(expenseTrend)}%
                                </span>
                                <span class="text-xs text-secondary">vs bulan lalu</span>
                            </div>
                        </div>
                        <div class="bg-primary border border-primary rounded-xl p-4">
                            <p class="text-xs text-secondary mb-1">Kategori Terbanyak</p>
                            <p class="text-base font-bold text-primary">${Object.keys(expenseStats).length > 0 
                                ? Object.entries(expenseStats).sort((a, b) => b[1] - a[1])[0][0]
                                : '-'}</p>
                            <p class="text-xs text-secondary mt-1">${Object.keys(expenseStats).length > 0 
                                ? formatCurrency(Object.entries(expenseStats).sort((a, b) => b[1] - a[1])[0][1])
                                : formatCurrency(0)}</p>
                        </div>
                    </div>
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-base font-semibold text-primary">Pengeluaran per Kategori</h3>
                            <span class="text-xs text-secondary">${Object.keys(expenseStats).length} kategori</span>
                        </div>
                        ${Object.keys(expenseStats).length > 0 ? `
                            <div class="chart-container mb-4">
                                ${renderPieChart(expenseStats, totalExpense)}
                            </div>
                            <div class="space-y-3">
                                ${Object.entries(expenseStats)
                                    .sort((a, b) => b[1] - a[1])
                                    .map(([category, amount], index) => {
                                        const percentage = ((amount / totalExpense) * 100).toFixed(1);
                                        const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#6366F1'];
                                        return `
                                            <div>
                                                <div class="flex justify-between items-center mb-2">
                                                    <div class="flex items-center gap-2">
                                                        <div class="w-3 h-3 rounded-full" style="background-color: ${colors[index % colors.length]}"></div>
                                                        <span class="text-sm text-primary">${category}</span>
                                                    </div>
                                                    <div class="text-right">
                                                        <span class="text-sm font-semibold text-primary">${formatCurrency(amount)}</span>
                                                        <span class="text-xs text-secondary ml-2">${percentage}%</span>
                                                    </div>
                                                </div>
                                                <div class="w-full h-2 bg-secondary rounded-full overflow-hidden">
                                                    <div class="h-full transition-all duration-500" style="width: ${percentage}%; background-color: ${colors[index % colors.length]}"></div>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                            </div>
                        ` : '<p class="text-sm text-secondary text-center py-8">Belum ada data pengeluaran</p>'}
                    </div>
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-base font-semibold text-primary">Trend 6 Bulan Terakhir</h3>
                            <div class="flex items-center gap-2">
                                <div class="flex items-center gap-1">
                                    <div class="w-3 h-3 rounded-full bg-green-400"></div>
                                    <span class="text-xs text-secondary">Pemasukan</span>
                                </div>
                                <div class="flex items-center gap-1">
                                    <div class="w-3 h-3 rounded-full bg-red-400"></div>
                                    <span class="text-xs text-secondary">Pengeluaran</span>
                                </div>
                            </div>
                        </div>
                        ${renderLineChart(monthlyTrend)}
                    </div>
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-base font-semibold text-primary">Pengeluaran 7 Hari Terakhir</h3>
                            <span class="text-xs text-secondary">Rata-rata: ${formatCurrency(Object.values(dailySpending).reduce((a, b) => a + b, 0) / 7)}</span>
                        </div>
                        ${renderBarChart(dailySpending)}
                    </div>
                </div>
            `;
        }

        function renderPieChart(data, total) {
            const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#6366F1'];
            const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
            
            let currentAngle = 0;
            const center = 120;
            const radius = 100;
            
            const slices = entries.map(([category, amount], index) => {
                const percentage = (amount / total) * 100;
                const angle = (percentage / 100) * 360;
                const startAngle = currentAngle;
                const endAngle = currentAngle + angle;
                
                const x1 = center + radius * Math.cos((startAngle - 90) * Math.PI / 180);
                const y1 = center + radius * Math.sin((startAngle - 90) * Math.PI / 180);
                const x2 = center + radius * Math.cos((endAngle - 90) * Math.PI / 180);
                const y2 = center + radius * Math.sin((endAngle - 90) * Math.PI / 180);
                
                const largeArc = angle > 180 ? 1 : 0;
                const path = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                
                const labelAngle = startAngle + angle / 2;
                const labelRadius = radius * 0.7;
                const labelX = center + labelRadius * Math.cos((labelAngle - 90) * Math.PI / 180);
                const labelY = center + labelRadius * Math.sin((labelAngle - 90) * Math.PI / 180);
                
                currentAngle = endAngle;
                
                return `
                    <path d="${path}" fill="${colors[index % colors.length]}" style="cursor: pointer; transition: opacity 0.2s;" 
                          onmouseover="this.style.opacity='0.8'"
                          onmouseout="this.style.opacity='1'">
                    </path>
                    ${percentage > 5 ? `
                        <text x="${labelX}" y="${labelY}" 
                              text-anchor="middle" 
                              dominant-baseline="middle" 
                              fill="white" 
                              font-size="12" 
                              font-weight="bold"
                              style="pointer-events: none;">
                            ${percentage.toFixed(0)}%
                        </text>
                    ` : ''}
                `;
            }).join('');
            
            const fillColor = settings.darkMode ? '#171A21' : '#FFFFFF';
            const textColor = settings.darkMode ? '#E5E7EB' : '#1F2937';
            const secondaryText = settings.darkMode ? '#9CA3AF' : '#6B7280';
            
            return `
                <div style="position: relative;">
                    <svg viewBox="0 0 240 240" style="width: 100%; max-width: 240px; margin: 0 auto; display: block;">
                        ${slices}
                        <circle cx="${center}" cy="${center}" r="${radius * 0.5}" fill="${fillColor}"/>
                        <text x="${center}" y="${center - 10}" text-anchor="middle" fill="${textColor}" font-size="14" font-weight="bold">Total</text>
                        <text x="${center}" y="${center + 10}" text-anchor="middle" fill="${secondaryText}" font-size="12">${formatCurrency(total)}</text>
                    </svg>
                </div>
            `;
        }

        function renderLineChart(monthlyData) {
            const entries = Object.entries(monthlyData);
            const maxValue = Math.max(...entries.flatMap(([_, v]) => [v.income, v.expense]), 1);
            const padding = 40;
            const width = 600;
            const height = 250;
            const chartWidth = width - padding * 2;
            const chartHeight = height - padding * 2;
            
            const incomePoints = entries.map(([key, value], index) => {
                const x = padding + (index / Math.max(entries.length - 1, 1)) * chartWidth;
                const y = height - padding - (value.income / maxValue) * chartHeight;
                return { x, y, value: value.income, label: key };
            });
            
            const expensePoints = entries.map(([key, value], index) => {
                const x = padding + (index / Math.max(entries.length - 1, 1)) * chartWidth;
                const y = height - padding - (value.expense / maxValue) * chartHeight;
                return { x, y, value: value.expense, label: key };
            });
            
            const incomePath = 'M ' + incomePoints.map(p => `${p.x},${p.y}`).join(' L ');
            const expensePath = 'M ' + expensePoints.map(p => `${p.x},${p.y}`).join(' L ');
            
            const gridColor = settings.darkMode ? '#262A34' : '#E5E7EB';
            const textColor = settings.darkMode ? '#9CA3AF' : '#6B7280';
            
            return `
                <div style="position: relative;">
                    <svg viewBox="0 0 ${width} ${height}" style="width: 100%; max-width: 600px; margin: 0 auto; display: block;">
                        ${[0, 0.25, 0.5, 0.75, 1].map(ratio => {
                            const y = height - padding - (ratio * chartHeight);
                            return `
                                <line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" 
                                      stroke="${gridColor}" stroke-width="1" stroke-dasharray="4"/>
                                <text x="${padding - 5}" y="${y}" text-anchor="end" fill="${textColor}" font-size="10">
                                    ${formatCurrency(maxValue * ratio)}
                                </text>
                            `;
                        }).join('')}
                        
                        <path d="${incomePath}" fill="none" stroke="#10B981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="${expensePath}" fill="none" stroke="#EF4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        
                        ${incomePoints.map(p => `
                            <circle cx="${p.x}" cy="${p.y}" r="4" fill="#10B981" style="cursor: pointer; transition: r 0.2s;"
                                    onmouseover="this.setAttribute('r', '6')"
                                    onmouseout="this.setAttribute('r', '4')"/>
                        `).join('')}
                        
                        ${expensePoints.map(p => `
                            <circle cx="${p.x}" cy="${p.y}" r="4" fill="#EF4444" style="cursor: pointer; transition: r 0.2s;"
                                    onmouseover="this.setAttribute('r', '6')"
                                    onmouseout="this.setAttribute('r', '4')"/>
                        `).join('')}
                        
                        ${entries.map(([key], index) => {
                            const x = padding + (index / Math.max(entries.length - 1, 1)) * chartWidth;
                            return `
                                <text x="${x}" y="${height - padding + 20}" text-anchor="middle" fill="${textColor}" font-size="10">
                                    ${getMonthName(key)}
                                </text>
                            `;
                        }).join('')}
                    </svg>
                </div>
            `;
        }

        function renderBarChart(dailyData) {
            const entries = Object.entries(dailyData);
            const maxValue = Math.max(...Object.values(dailyData), 1);
            const padding = 40;
            const width = 600;
            const height = 200;
            const chartHeight = height - padding * 2;
            const barWidth = (width - padding * 2) / entries.length * 0.7;
            const barSpacing = (width - padding * 2) / entries.length;
            
            const gridColor = settings.darkMode ? '#262A34' : '#E5E7EB';
            const textColor = settings.darkMode ? '#9CA3AF' : '#6B7280';
            
            return `
                <div style="position: relative;">
                    <svg viewBox="0 0 ${width} ${height}" style="width: 100%; max-width: 600px; margin: 0 auto; display: block;">
                        ${[0, 0.5, 1].map(ratio => {
                            const y = height - padding - (ratio * chartHeight);
                            return `
                                <line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" 
                                      stroke="${gridColor}" stroke-width="1" stroke-dasharray="4"/>
                                <text x="${padding - 5}" y="${y}" text-anchor="end" fill="${textColor}" font-size="10">
                                    ${formatCurrency(maxValue * ratio)}
                                </text>
                            `;
                        }).join('')}
                        
                        ${entries.map(([date, amount], index) => {
                            const barHeight = maxValue > 0 ? (amount / maxValue) * chartHeight : 0;
                            const x = padding + index * barSpacing + (barSpacing - barWidth) / 2;
                            const y = height - padding - barHeight;
                            const dayName = new Date(date).toLocaleDateString('id-ID', { weekday: 'short' });
                            const isToday = date === new Date().toISOString().split('T')[0];
                            
                            return `
                                <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" 
                                      fill="${isToday ? '#2563EB' : '#EF4444'}" 
                                      rx="4" style="cursor: pointer; transition: opacity 0.2s;"
                                      onmouseover="this.style.opacity='0.8'"
                                      onmouseout="this.style.opacity='1'"/>
                                <text x="${x + barWidth / 2}" y="${height - padding + 20}" 
                                      text-anchor="middle" fill="${textColor}" font-size="10">
                                    ${dayName}
                                </text>
                            `;
                        }).join('')}
                    </svg>
                </div>
            `;
        }

        function getMonthName(key) {
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
            const month = parseInt(key.split('-')[1]) - 1;
            return months[month];
        }

        function renderSettings() {
            return `
                <div class="space-y-4">
                    <h1 class="text-2xl font-bold text-primary mb-6">Pengaturan</h1>
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <p class="text-sm font-semibold text-primary mb-4">Notifikasi</p>
                        <div class="space-y-4">
                            <div class="flex justify-between items-center py-2">
                                <div>
                                    <p class="text-sm font-medium text-primary">Reminder Hutang</p>
                                    <p class="text-xs text-secondary mt-1">Dapatkan pengingat untuk hutang yang akan jatuh tempo</p>
                                </div>
                                <button onclick="toggleReminderHutang()" class="toggle-switch ${settings.reminderHutang ? 'active' : ''}">
                                    <div class="toggle-knob"></div>
                                </button>
                            </div>
                            <div class="border-t border-primary"></div>
                            <div class="flex justify-between items-center py-2">
                                <div>
                                    <p class="text-sm font-medium text-primary">Limit Harian</p>
                                    <p class="text-xs text-secondary mt-1">Peringatan jika pengeluaran melebihi batas harian</p>
                                </div>
                                <button onclick="toggleLimitHarian()" class="toggle-switch ${settings.limitHarian ? 'active' : ''}">
                                    <div class="toggle-knob"></div>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <p class="text-sm font-semibold text-primary mb-4">Tampilan</p>
                        <div class="space-y-4">
                            <div class="flex justify-between items-center py-2">
                                <div>
                                    <p class="text-sm font-medium text-primary">Mode Gelap</p>
                                    <p class="text-xs text-secondary mt-1">Aktifkan tema gelap untuk kenyamanan mata</p>
                                </div>
                                <button onclick="toggleDarkMode()" class="toggle-switch ${settings.darkMode ? 'active' : ''}">
                                    <div class="toggle-knob"></div>
                                </button>
                            </div>
                            <div class="border-t border-primary"></div>
                            <div class="flex justify-between items-center py-2">
                                <div>
                                    <p class="text-sm font-medium text-primary">Animasi</p>
                                    <p class="text-xs text-secondary mt-1">Efek transisi dan animasi pada aplikasi</p>
                                </div>
                                <button onclick="toggleAnimations()" class="toggle-switch ${settings.animations ? 'active' : ''}">
                                    <div class="toggle-knob"></div>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-primary border border-primary rounded-xl p-5">
                        <p class="text-sm font-semibold text-primary mb-4">Data & Backup</p>
                        <div class="space-y-3">
                            <button onclick="handleExport()" class="settings-btn settings-btn-primary">
                                ${icons.download}
                                <span>Export ke Excel</span>
                            </button>
                            <button onclick="handleBackup()" class="settings-btn settings-btn-secondary">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                <span>Backup Data JSON</span>
                            </button>
                            <button onclick="handleRestore()" class="settings-btn settings-btn-secondary">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                <span>Restore Data JSON</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }

        // Navigation
        function navigateTo(page) {
            currentPage = page;
            renderPage();
            renderDock();
        }

        function setFilter(type) {
            filterType = type;
            renderPage();
        }

        function renderPage() {
            const content = document.getElementById('mainContent');
            
            switch(currentPage) {
                case 'dashboard':
                    content.innerHTML = renderDashboard();
                    break;
                case 'transactions':
                    content.innerHTML = renderTransactions();
                    break;
                case 'charts':
                    content.innerHTML = renderCharts();
                    break;
                case 'settings':
                    content.innerHTML = renderSettings();
                    break;
            }
        }

        function renderDock() {
            const menuItems = [
                { id: 'dashboard', icon: 'home', label: 'Dashboard' },
                { id: 'transactions', icon: 'fileText', label: 'Transaksi' },
                { id: 'charts', icon: 'pieChart', label: 'Grafik' },
                { id: 'settings', icon: 'settings', label: 'Settings' }
            ];
            
            const dock = document.getElementById('dockMenu');
            dock.innerHTML = '';
            
            menuItems.forEach(item => {
                const isActive = currentPage === item.id;
                
                const button = document.createElement('button');
                button.onclick = () => navigateTo(item.id);
                button.style.cssText = 'background: none; border: none; cursor: pointer;';
                
                const iconWrapper = document.createElement('div');
                iconWrapper.className = isActive ? 'text-blue-500' : 'icon-color';
                iconWrapper.style.cssText = 'transition: color 0.2s ease;';
                iconWrapper.innerHTML = icons[item.icon];
                
                button.appendChild(iconWrapper);
                dock.appendChild(button);
            });
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            renderPage();
            renderDock();
            
            document.getElementById('formType').addEventListener('change', updateCategoryOptions);
            
            // Submit button handler
            document.getElementById('submitBtn').addEventListener('click', () => {
                const type = document.getElementById('formType').value;
                const amount = parseFloat(document.getElementById('formAmount').value);
                const category = document.getElementById('formCategory').value;
                const description = document.getElementById('formDescription').value;
                
                if (!amount || amount <= 0) {
                    alert('Jumlah harus lebih dari 0!');
                    return;
                }
                
                const transaction = {
                    id: Date.now(),
                    type: type,
                    amount: amount,
                    category: category,
                    description: description,
                    date: new Date().toISOString().split('T')[0]
                };
                
                // Add debt/receivable specific fields
                if (type === 'debt' || type === 'receivable') {
                    transaction.personName = document.getElementById('formPersonName').value;
                    transaction.dueDate = document.getElementById('formDueDate').value;
                    
                    if (!transaction.personName) {
                        alert('Nama harus diisi!');
                        return;
                    }
                }
                
                transactions.unshift(transaction);
                saveData();
                closeModal();
                renderPage();
                
                showNotification('✅ Transaksi berhasil ditambahkan!', 'success');
                
                // Check daily limit for expenses
                if (settings.limitHarian && type === 'expense') {
                    const today = new Date().toISOString().split('T')[0];
                    const todayExpenses = transactions
                        .filter(t => t.type === 'expense' && t.date === today)
                        .reduce((sum, t) => sum + t.amount, 0);
                    
                    if (todayExpenses > settings.dailyLimit) {
                        showNotification(`⚠️ Pengeluaran hari ini melebihi limit!`, 'error');
                    }
                }
            });
        });
    