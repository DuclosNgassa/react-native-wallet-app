import { API_URL } from "@/constants/api.js";
import { useCallback, useState } from "react";
import { Alert } from "react-native";

export const useTransactions = (userId) => {
    const [transactions, setTransactions] = useState([]);
    const [summary, setSummary] = useState({
        balance: 0,
        income: 0,
        expenses: 0
    });

    const [isLoading, setIsLoading] = useState(true);

    const fetchTransactions = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/${userId}`);
            const data = await response.json();
            setTransactions(data);
        } catch (error) {
            console.error("Error fetching transactions", error);
        }
    }, [userId]);

    const fetchSummary = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/summary/${userId}`);
            const data = await response.json();
            setSummary(data);

        } catch (error) {
            console.error("Error fetching summary", error);
        }
    }, [userId]);

    const loadData = useCallback(async () => {
        if (!userId) {
            return;
        }
        setIsLoading(true);
        try {
            await Promise.all([fetchTransactions(), fetchSummary()])
        } catch (error) {
            console.error("Error loading data", error);
        } finally {
            setIsLoading(false);
        }
    }, [userId, fetchSummary, fetchTransactions]);

    const deleteTransactions = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            if (!response.ok) {
                throw new Error("Failed to delete transaction with id: " + id);
            }
            // Refresh data after deletion
            loadData()
            Alert.alert("Success", "Transaction deleted successfully");
        } catch (error) {
            console.error("Error deleting transaction", error)
            Alert.alert("Error", error)
        }
    }

    return { transactions, summary, isLoading, loadData, deleteTransactions };
}